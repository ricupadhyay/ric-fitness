// Cloud sync: each signed-in person gets private documents, one per month plus one for their profile.
const V='https://www.gstatic.com/firebasejs/13.5.1/firebase-';
const say=t=>$('cMsg').textContent=t;
const SYNCED='ricfitness.synced',OWNER='ricfitness.owner';

function flatten(data){
  const out={},put=(bucket,key,val)=>out[bucket+'|'+key.replace(/[\/.~*\[\]]/g,'_')]=val;
  put('profile','me',{t:'me',v:data.me});
  data.custom.forEach(x=>put('profile','custom_'+x.id,{t:'custom',v:x}));
  for(const t of ['food','burn','lift'])data[t].forEach(x=>put(x.d.slice(0,7),t+'_'+x.id,{t,v:x}));
  for(const t of ['water','weights'])for(const [d,v] of Object.entries(data[t]))put(d.slice(0,7),t+'_'+d,{t,d,v});
  return out;
}
function rebuild(flat){
  const d=fresh();
  for(const e of Object.values(flat)){
    if(e.t==='me')d.me=e.v;
    else if(e.t==='water'||e.t==='weights')d[e.t][e.d]=e.v;
    else if(d[e.t])d[e.t].push(e.v);
  }
  for(const t of ['food','burn','lift','custom'])d[t].sort((a,b)=>a.id<b.id?-1:1);
  return clean(d);
}
const stable=o=>JSON.stringify(o,(k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.entries(v).sort()):v);
const show=()=>{try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){}render();};

async function start(){
  if(!window.FIREBASE_CONFIG){say('Cloud saving is not set up yet. Your data is saved on this phone only.');return}
  let A,F,auth,store;
  try{
    const app=(await import(V+'app.js')).initializeApp(window.FIREBASE_CONFIG);
    A=await import(V+'auth.js');F=await import(V+'firestore.js');
    auth=A.getAuth(app);
    store=F.initializeFirestore(app,{localCache:F.persistentLocalCache({tabManager:F.persistentMultipleTabManager()})});
  }catch(e){say('Cloud could not load. Entries are saved on this phone and sync next time.');return}

  let uid=null,ready=false,shadow={},stop=null;
  const months=()=>F.collection(store,'users',uid,'months');
  const remember=()=>{try{localStorage.setItem(SYNCED,stable(shadow))}catch(e){}};
  const fromDocs=snap=>{const flat={};snap.forEach(doc=>{for(const [k,v] of Object.entries(doc.data().e||{}))flat[doc.id+'|'+k]=v});return flat};
  function push(){
    if(!ready)return;
    const now=flatten(db),changes={};
    const note=(key,val)=>{const [b,k]=key.split('|');(changes[b]||(changes[b]={}))[k]=val};
    for(const k in now)if(stable(now[k])!==stable(shadow[k]))note(k,now[k]);
    for(const k in shadow)if(!(k in now))note(k,F.deleteField());
    for(const [bucket,e] of Object.entries(changes))
      F.setDoc(F.doc(months(),bucket),{e},{merge:true}).catch(()=>say('The cloud refused a save. Check the Firestore rules.'));
    shadow=now;remember();
  }
  async function connect(){
    try{
      if(localStorage.getItem(OWNER)===uid){shadow=JSON.parse(localStorage.getItem(SYNCED)||'{}')}
      else{
        // first time on this phone: join what is here with what is in the cloud
        const cloud=fromDocs(await F.getDocsFromServer(months()));
        const other=localStorage.getItem(OWNER);
        db=rebuild({...(other?{}:flatten(db)),...cloud});
        shadow=cloud;localStorage.setItem(OWNER,uid);remember();show();fillMe();
      }
      ready=true;push();
      stop=F.onSnapshot(months(),{includeMetadataChanges:true},snap=>{
        if(snap.metadata.fromCache)return;
        const flat=fromDocs(snap);
        say(snap.metadata.hasPendingWrites?'Saving to cloud…':'All data saved to cloud.');
        if(stable(flat)!==stable(shadow)){db=rebuild(flat);shadow=flat;remember();show();fillMe();}
      },()=>say('Cannot read the cloud. Check the Firestore rules.'));
    }catch(e){say('Could not reach the cloud. It will retry when you are online.');addEventListener('online',connect,{once:true});}
  }
  window.onSaved=push;
  A.onAuthStateChanged(auth,user=>{
    if(stop){stop();stop=null}ready=false;
    uid=user?user.uid:null;
    $('authForm').hidden=!!user;$('signedIn').hidden=!user;
    if(user){$('who').textContent=user.email;say('Connecting…');connect();}
    else say('Sign in to keep your data in the cloud.');
  });
  const nice=e=>({'auth/invalid-credential':'Wrong email or password.','auth/email-already-in-use':'That email already has an account. Tap Sign in.','auth/weak-password':'Use at least 6 characters.','auth/invalid-email':'Check the email address.','auth/missing-email':'Type your email first.'}[e.code]||'That did not work. Check your internet and try again.');
  const cred=()=>[auth,$('email').value.trim(),$('pass').value];
  $('authForm').onsubmit=e=>{e.preventDefault();A.signInWithEmailAndPassword(...cred()).catch(x=>say(nice(x)))};
  $('signUp').onclick=()=>A.createUserWithEmailAndPassword(...cred()).catch(x=>say(nice(x)));
  $('forgot').onclick=()=>A.sendPasswordResetEmail(auth,$('email').value.trim()).then(()=>say('If that account exists, a reset email is on its way.')).catch(x=>say(nice(x)));
  $('signOut').onclick=async()=>{
    say('Saving before sign out…');
    const done=await Promise.race([F.waitForPendingWrites(store).then(()=>true),new Promise(r=>setTimeout(()=>r(false),5000))]);
    if(!done){say('Not signed out: some entries have not reached the cloud. Go online and try again.');return}
    if(stop){stop();stop=null}ready=false;
    [KEY,OWNER,SYNCED].forEach(k=>localStorage.removeItem(k));db=fresh();render();fillMe();
    await A.signOut(auth);
  };
}
start();
