// name|kcal|protein|carbs|fat|fiber for one serving (approximate)
const FOOD_DATA=`
Roti / chapati (1)|120|3.5|20|3|3
Plain paratha (1)|210|4.5|28|9|4
White rice, cooked (150 g)|195|4|43|0.4|0.6
Brown rice, cooked (150 g)|165|3.5|35|1.3|2.4
Dal (1 katori, 150 g)|150|9|20|4|5
Rajma (150 g)|190|10|28|5|8
Chole (150 g)|240|11|32|8|9
Paneer (100 g)|296|20|4.5|22|0
Paneer bhurji (150 g)|320|17|8|24|1.5
Curd (100 g)|61|3.5|4.7|3.3|0
Greek yogurt (100 g)|73|10|4|2|0
Toned milk (250 ml)|150|8|12|7.5|0
Idli (2)|130|4|27|0.5|1.5
Plain dosa (1)|170|4|29|4|1.5
Sambar (1 katori)|100|4.5|15|2.5|3.5
Poha (1 plate)|270|5|46|8|3
Upma (1 plate)|250|6|38|8|3
Oats, dry (40 g)|150|5|27|3|4
Whole egg (1)|72|6.3|0.4|4.8|0
Egg white (1)|17|3.6|0.2|0.1|0
Chicken breast, cooked (100 g)|165|31|0|3.6|0
Chicken curry (150 g)|240|22|6|14|1
Chicken biryani (1 plate)|490|24|58|18|3
Veg biryani (1 plate)|400|9|62|13|5
Fish, cooked (100 g)|140|24|0|4|0
Soya chunks, dry (50 g)|172|26|16|0.5|6.5
Tofu (100 g)|144|15|3|8|2
Sprouts (100 g)|100|7|17|0.5|4
Banana (1)|105|1.3|27|0.4|3.1
Apple (1)|95|0.5|25|0.3|4.4
Mango (1 cup)|99|1.4|25|0.6|2.6
Almonds (10)|70|2.6|2.5|6|1.5
Peanuts (30 g)|170|7.8|5|14.5|2.5
Peanut butter (1 tbsp)|95|3.5|3.5|8|1
Whey protein (1 scoop)|120|24|3|1.5|0
Brown bread (2 slices)|150|7|26|2|4
Sweet potato (150 g)|130|2.4|30|0.2|4.5
Boiled potato (150 g)|130|3|30|0.2|2.7
Salad (1 bowl)|40|2|8|0.3|3
Ghee (1 tsp)|45|0|0|5|0
Samosa (1)|260|4|28|15|2
Pizza (1 slice)|285|12|36|10|2.5
Chai with milk and sugar (1 cup)|80|2|12|2.5|0
Black coffee (1 cup)|5|0.3|0|0|0
Jowar roti (1)|110|3.3|22|1|3
Bajra roti (1)|130|3.5|23|2.5|3
Makki roti (1)|150|3|25|4|3
Ragi roti (1)|120|2.5|23|2|3.5
Butter naan (1)|320|8|48|10|2
Tandoori roti (1)|130|4|27|1|3
Puri (2)|200|3.5|22|11|2
Bhatura (1)|280|6|36|13|1.5
Aloo paratha (1)|290|6|40|12|4
Paneer paratha (1)|330|11|34|17|4
Thepla (1)|120|3|17|4.5|2
Jeera rice (150 g)|240|4|42|6|1
Curd rice (1 bowl)|280|8|42|9|1
Lemon rice (1 plate)|330|6|52|11|2
Veg pulao (1 plate)|320|7|52|9|4
Egg fried rice (1 plate)|420|13|55|16|2
Khichdi (1 bowl)|270|10|44|6|4
Egg biryani (1 plate)|450|16|58|17|3
Mutton biryani (1 plate)|560|27|57|25|3
Quinoa, cooked (150 g)|180|6.6|32|2.9|4.2
Daliya, cooked (1 bowl)|180|6|35|2|6
Toor dal fry (150 g)|180|9|22|6|5
Moong dal (150 g)|140|9|20|3|5
Dal makhani (150 g)|260|10|24|14|7
Kadhi (150 g)|150|5|12|9|1
Black chana curry (150 g)|230|11|32|7|10
Palak paneer (150 g)|260|13|9|20|3
Matar paneer (150 g)|280|13|14|20|4
Shahi paneer (150 g)|340|13|12|27|2
Paneer tikka (6 pieces)|300|19|8|22|2
Aloo gobi (150 g)|160|4|19|8|4
Bhindi sabzi (100 g)|120|2.5|10|8|4
Baingan bharta (150 g)|150|3|14|9|5
Mixed veg sabzi (150 g)|160|4|16|9|5
Jeera aloo (150 g)|200|3|28|9|3
Lauki sabzi (150 g)|100|2|10|6|3
Egg curry (2 eggs)|280|15|9|20|2
Omelette (2 eggs)|190|13|2|14|0.5
Egg bhurji (2 eggs)|220|14|4|16|1
Boiled eggs (2)|144|12.6|0.8|9.6|0
Butter chicken (150 g)|330|22|9|23|1.5
Tandoori chicken (2 pieces)|260|35|4|11|1
Chicken tikka (6 pieces)|220|32|4|8|1
Grilled chicken (150 g)|248|46|0|5.4|0
Mutton curry (150 g)|330|23|6|24|1
Fish curry (150 g)|220|22|6|12|1
Fish fry (1 piece)|230|20|8|13|0.5
Prawns, cooked (100 g)|100|20|1|1.5|0
Tuna in water (100 g)|110|25|0|1|0
Salmon, cooked (100 g)|206|22|0|12|0
Medu vada (2)|280|8|28|15|3
Masala dosa (1)|330|7|50|11|4
Rava dosa (1)|220|5|34|7|1.5
Uttapam (1)|220|6|36|6|3
Pongal (1 bowl)|300|8|42|11|2
Coconut chutney (2 tbsp)|70|1|3|6|2
Besan chilla (2)|260|11|28|11|5
Moong dal chilla (2)|220|13|30|5|5
Dhokla (4 pieces)|200|8|30|5|2
Vada pav (1)|300|7|40|13|3
Pav bhaji (1 plate)|450|10|62|18|8
Misal pav (1 plate)|480|17|62|19|11
Kachori (1)|220|4|23|12|2
Veg pakora (100 g)|300|6|28|18|4
Bhel puri (1 plate)|250|6|42|7|4
Pani puri (6)|220|4|36|7|3
Aloo tikki (2)|260|4|36|11|3
Veg momos (6)|240|7|40|6|3
Chicken momos (6)|280|17|30|10|1.5
Veg noodles (1 plate)|380|9|58|13|4
Instant noodles (1 pack)|310|7|44|12|2
Pasta, red sauce (1 plate)|380|12|62|9|5
Veg burger (1)|340|10|45|13|4
Chicken burger (1)|400|22|40|17|2
French fries (medium)|340|4|44|16|4
Veg sandwich (1)|250|8|36|8|4
Chicken sandwich (1)|320|22|32|11|3
Chicken roll (1)|420|22|44|17|3
Paneer roll (1)|430|16|46|20|4
White bread (2 slices)|150|5|28|2|1.5
Butter (1 tsp)|36|0|0|4|0
Cheese slice (1)|62|3.5|1.5|4.7|0
Olive oil (1 tbsp)|119|0|0|13.5|0
Cooking oil (1 tbsp)|124|0|0|14|0
Buttermilk (1 glass)|40|2|4|1.5|0
Sweet lassi (1 glass)|220|7|32|7|0
Full cream milk (250 ml)|220|8|12|15|0
Skim milk (250 ml)|88|8.5|12|0.3|0
Soy milk (250 ml)|100|7|8|4|1
Coffee with milk and sugar (1 cup)|90|2.5|13|3|0
Green tea (1 cup)|2|0|0|0|0
Coconut water (1 glass)|45|1.7|9|0.5|2.6
Orange juice (1 glass)|112|1.7|26|0.5|0.5
Sugarcane juice (1 glass)|180|0|45|0|0
Cola (330 ml)|139|0|35|0|0
Protein bar (1)|200|20|20|7|5
Mass gainer (100 g)|380|20|70|3|2
Creatine (5 g)|0|0|0|0|0
Muesli (50 g)|190|5|33|4|4
Cornflakes (30 g)|113|2|25|0.3|1
Cashews (10)|87|2.8|5|7|0.5
Walnuts (4 halves)|52|1.2|1.1|5.2|0.5
Pistachios (20)|80|3|4|6.5|1.5
Raisins (2 tbsp)|60|0.6|16|0.1|0.8
Dates (2)|133|0.8|36|0.1|3.2
Chia seeds (1 tbsp)|58|2|5|3.7|4
Flax seeds (1 tbsp)|55|1.9|3|4.3|2.8
Pumpkin seeds (30 g)|170|9|3|14|2
Roasted chana (30 g)|110|6|17|1.8|5
Makhana, roasted (30 g)|105|3|22|0.5|2
Orange (1)|62|1.2|15|0.2|3.1
Guava (1)|68|2.6|14|1|5.4
Papaya (1 cup)|62|0.7|16|0.4|2.5
Watermelon (1 cup)|46|0.9|12|0.2|0.6
Grapes (1 cup)|104|1.1|27|0.2|1.4
Pomegranate (1 cup)|144|2.9|33|2|7
Pineapple (1 cup)|82|0.9|22|0.2|2.3
Chikoo (1)|83|0.4|20|1|5
Strawberries (1 cup)|49|1|12|0.5|3
Cucumber (1)|45|2|11|0.3|1.5
Carrot (1)|25|0.6|6|0.1|1.7
Tomato (1)|22|1.1|4.8|0.2|1.5
Broccoli (100 g)|35|2.4|7|0.4|3.3
Spinach, cooked (100 g)|23|3|3.8|0.3|2.4
Corn on the cob (1)|100|3.4|22|1.5|2.5
Chicken soup (1 bowl)|100|9|8|3.5|1
Tomato soup (1 bowl)|110|2|18|3.5|2
Gulab jamun (1)|150|2|22|6|0.3
Rasgulla (1)|120|2.5|24|1.5|0
Jalebi (100 g)|380|3|62|14|0.5
Besan ladoo (1)|185|3.5|21|10|1.5
Kheer (1 bowl)|250|7|38|8|0.5
Gajar halwa (1 bowl)|320|6|38|17|3
Vanilla ice cream (1 scoop)|140|2.5|17|7|0
Dark chocolate (30 g)|170|2|13|12|3
Milk chocolate (30 g)|160|2.3|18|9|1
Marie biscuits (4)|110|2|19|3|0.5
Sugar (1 tsp)|16|0|4|0|0
Honey (1 tbsp)|64|0.1|17|0|0
Jaggery (10 g)|38|0|10|0|0
`;
