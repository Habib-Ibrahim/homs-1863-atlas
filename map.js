/* Homs, web supplement. Local drawing units, not geographic coordinates.
   Site keys point to register entries in the manuscript edition. */
const atlasMap = (()=>{
"use strict";
const markers=[
  {"id":"G1","p":[639,294],"en":"Bāb al-Sūq","ar":"باب السوق","refs":["H01","K01","K02","K10","X20","X22","W79","X52"]},
  {"id":"G2","p":[504,444],"en":"Bāb Hūd","ar":"باب هود","refs":["H06","X16","X17","X18","X27","X29"]},
  {"id":"G3","p":[548,572],"en":"Al-Masdūd","ar":"الباب المسدود","refs":["X12","X13","X14","X15"]},
  {"id":"G4","p":[598,604],"en":"Bāb al-Turkmān","ar":"باب التركمان","refs":["H49","X11"]},
  {"id":"G5","p":[722,670],"en":"Bāb al-Sibāʿ","ar":"باب السباع","refs":["S07","S09","S11","S13","S22"]},
  {"id":"G6","p":[1031,633],"en":"Bāb al-Drayb","ar":"باب الدريب","refs":["D07","D14","D23","D25","D41","X01","X02","X05","D50","D71"]},
  {"id":"G7","p":[1007,306],"en":"Bāb Tadmur","ar":"باب تدمر","refs":["T01","T05","T07","T09","X06"]},
  {"id":"Kab","p":[1019,592],"en":"Shrine of Kaʿb al-Aḥbār","ar":"مقام كعب الأحبار","refs":["D23","D24","X01","X03","D80"]},
  {"id":"Jafar","p":[1099,647],"en":"Shrine of Jaʿfar al-Ṭayyār","ar":"مقام جعفر الطيار","refs":["D24","D25","D26","H25","X02","X04","D50","D81"]},
  {"id":"Fadail","p":[856,437],"en":"Al-Faḍāʾil Mosque","ar":"جامع الفضائل","refs":["C19","S57"]},
  {"id":"Forty","p":[856,437],"en":"Church of the Forty Martyrs","ar":"كنيسة الأربعين شهيداً","refs":["C20"]},
  {"id":"Khalid","p":[704,120],"en":"Shrine of al-Sayyid Khālid","ar":"مقام السيد خالد","refs":["H22","X52","X53"]},
  {"id":"Elian","p":[995,431],"en":"Monastery of St Elian","ar":"دير القديس إيليان","refs":["W09","T08","W41","W47","W48","W71","T26","W75","W76","W78","W80","W81","W85","W90"]},
  {"id":"Two","p":[926,605],"en":"Mosque of the Two Minarets","ar":"جامع تحت المادنتين","refs":["D01","D13","D27","D59","D78"]},
  {"id":"Abrar","p":[926,605],"en":"Al-Abrār Mosque","ar":"جامع الأبرار","refs":["D01","D04","D28","D60","D79"]},
  {"id":"Siraj","p":[912,428],"en":"Al-Sirāj Mosque","ar":"جامع السراج","refs":["W10","W12","H44","W20","W21","W22","S55","S56"]},
  {"id":"Qasim","p":[995,431],"en":"Shaykh Qāsim Mosque","ar":"جامع الشيخ قاسم","refs":["T08","T16","T26","T27","T29"]},
  {"id":"Anin","p":[1013,365],"en":"Shaykh ʿAnīn Mosque","ar":"جامع الشيخ عنين","refs":["T07","T12","T37"]},
  {"id":"Saliba","p":[948,474],"en":"Al-Ṣalība al-ʿIṣyātī Mosque","ar":"جامع الصليبة العصياتي","refs":["W13"]},
  {"id":"Sad","p":[878,645],"en":"Shaykh Saʿd Mosque","ar":"جامع الشيخ سعد","refs":["S14","S15","S24"]},
  {"id":"Wahshi","p":[957,548],"en":"Waḥshī and Tūbān Mosque","ar":"جامع وحشي وتوبان","refs":["B02","B09","B10","B14","B17"]},
  {"id":"Shrine","p":[957,548],"en":"Shrine of Waḥshī and Tūbān","ar":"مقام وحشي وتوبان","refs":["B09","B13","B33"]},
  {"id":"Barq","p":[878,645],"en":"Shaykh Barq Mosque","ar":"جامع الشيخ برق","refs":["S26"]},
  {"id":"Naqib","p":[861,375],"en":"House of Naqīb Efendi al-Zahrāwī","ar":"دار نقيب أفندي الزهراوي","refs":["H59","H60","H61","H62","H64"]},
  {"id":"Zawiya","p":[640,494],"en":"Al-Zāwiya Mosque","ar":"جامع الزاوية","refs":["H45","H46","V26","V30"]},
  {"id":"Pasha","p":[699,378],"en":"Ḥammām al-Pāshā","ar":"حمام الباشا","refs":["H31"]},
  {"id":"Sawmaa","p":[316,491],"en":"Al-Ṣawmaʿa","ar":"الصومعة","refs":["X17","X19","X49"]}
],
segments=[
  {"id":"GK","en":"Drūbī passage vicinity to crossing","ar":"من جوار دهليز الدروبي إلى التقاطع","kind":"trial","refs":["S03","S04","S05","S06","S29"],"routes":["R01","R08"],"path":[[838.21,564.39],[843.58,564.39],[850.74,562.6]]},
  {"id":"KL","en":"Eastern street to the bend","ar":"الشارع الشرقي حتى المنعطف","kind":"trial","refs":["S03","S04","S05","S06","S29"],"routes":["R01"],"path":[[850.74,562.6],[859.69,557.23],[875.8,555.44],[895.49,555.44]]},
  {"id":"LU","en":"Turn towards ʿUmar","ar":"المنعطف نحو عمر","kind":"gap","refs":["S03","S04","S05","S06","S29"],"routes":["R01"],"path":[[895.49,555.44],[897.28,550.07],[906.23,548.28],[920.55,542.91],[913.39,530.38]]},
  {"id":"UV","en":"Southern street by III/944","ar":"الشارع الجنوبي قرب العقار III/944","kind":"trial","refs":["W14","W15","W62","W65","D18"],"routes":["R01"],"path":[[913.39,530.38],[931.29,532.17],[938.45,533.96],[940.24,539.33],[965.3,539.33]]},
  {"id":"VR","en":"Return north from the bend","ar":"العودة شمالاً من المنعطف","kind":"gap","refs":["W14","W15","W62","W65","D18"],"routes":["R01"],"path":[[965.3,539.33],[961.72,525.01],[958.14,512.48]]},
  {"id":"UN","en":"Northern approach","ar":"المدخل الشمالي","kind":"trial","refs":["W14","W15","W62","W65","D18"],"routes":["R01"],"path":[[913.39,530.38],[909.81,521.43],[909.81,514.27]]},
  {"id":"NR","en":"Upper street","ar":"الشارع العلوي","kind":"trial","refs":["W14","W15","W62","W65","D18"],"routes":["R01"],"path":[[909.81,514.27],[925.92,516.06],[942.03,514.27],[958.14,512.48]]},
  {"id":"NB","en":"Short approach towards the bath","ar":"الطريق القصير إلى جهة الحمّام","kind":"trial","refs":["W14","W15","W62","W65","D18"],"routes":["R01"],"path":[[909.81,514.27],[908.02,496.37],[916.97,496.37],[934.87,492.79]]},
  {"id":"RB","en":"Return towards the bath blocks","ar":"العودة نحو الأبنية المحيطة بالحمّام","kind":"trial","refs":["W14","W15","W62","W65","D18"],"routes":["R01"],"path":[[958.14,512.48],[959.93,492.79],[945.61,492.79],[934.87,492.79]]},
  {"id":"BW","en":"Western turn into Ṣalība","ar":"المنعطف الغربي إلى الصليبة","kind":"trial","refs":["W14","W15","W62","W65","D18"],"routes":["R01"],"path":[[934.87,492.79],[931.29,480.26],[936.66,480.26]]},
  {"id":"approach","en":"Oven street approach","ar":"الطريق إلى شارع الفرن","kind":"trial","refs":["W14","W15","W62","W65","D18"],"routes":["R01"],"path":[[936.66,480.26],[947.4,480.26],[952.77,478.47],[958.14,478.47]]},
  {"id":"A","en":"North from the Ṣalība trial","ar":"شمالاً من الموضع المقترح للصليبة","kind":"trial","refs":["W02","W05","W73","W74"],"routes":["R02","R16"],"path":[[958.14,478.47],[958.14,476.68],[956.35,464.15],[952.77,456.99],[952.77,449.83],[950.98,442.67],[949.19,431.93]]},
  {"id":"B","en":"Between the fourth and fifth junctions","ar":"بين التقاطعين الرابع والخامس","kind":"probable","refs":["W01","W19","W40"],"routes":["R02","R16"],"path":[[949.19,431.93],[965.3,428.35]]},
  {"id":"C","en":"Fifth junction towards St Elian","ar":"من التقاطع الخامس نحو دير مار ليان","kind":"probable","refs":["W40","W41","W09"],"routes":["R02","R16"],"path":[[965.3,428.35],[979.62,426.56]]},
  {"id":"D","en":"Past the monastery block","ar":"محاذاة أبنية الدير","kind":"trial","refs":["W41","W71","W75","T20","T21","T22","T23","T24","T25","T27","T28"],"routes":["R02","R16"],"path":[[979.62,426.56],[1008.26,424.77]]},
  {"id":"F","en":"East to the later Tadmur fork","ar":"شرقاً نحو مفترق طريق تدمر المتأخّر","kind":"probable","refs":["T05","T13"],"routes":["R02"],"path":[[1020.79,353.17],[1029.74,351.38],[1040.48,351.38]]},
  {"id":"T","en":"Western continuation of the Tadmur road","ar":"امتداد طريق تدمر غرباً","kind":"probable","refs":["T05","T06","T13"],"routes":["R02"],"path":[[1020.79,353.17],[1017.21,353.17],[1001.1,354.96],[986.78,354.96],[976.04,356.75],[959.93,358.54],[947.4,360.33]]},
  {"id":"W","en":"West arm towards al-Sirāj","ar":"الفرع الغربي نحو السراج","kind":"probable","refs":["W01","W10","W12"],"routes":["R07","R16"],"path":[[949.19,431.93],[916.97,439.09]]},
  {"id":"U","en":"Fourth arm of the crossing","ar":"الفرع الرابع عند التقاطع","kind":"trial","refs":["W01","W19"],"routes":["R02","R16"],"path":[[949.19,431.93],[949.19,424.77],[947.4,414.03],[945.61,406.87]]},
  {"id":"E","en":"From the fork to the northern side street","ar":"من المفترق إلى الشارع الجانبي الشمالي","kind":"gap","refs":["W41","T05","T08"],"routes":["R02"],"path":[[1008.26,424.77],[1008.26,417.61],[1010.05,408.66],[1011.84,399.71]]},
  {"id":"EN","en":"Side street to the Tadmur road","ar":"من الشارع الجانبي إلى طريق تدمر","kind":"gap","refs":["W41","T05","T08"],"routes":["R02"],"path":[[1011.84,399.71],[1015.42,392.55],[1020.79,383.6],[1020.79,378.23],[1020.79,371.07],[1019.0,360.33],[1020.79,353.17]]},
  {"id":"QShop","en":"Northern frontage test","ar":"واجهة الدكاكين الشمالية المحتملة","kind":"trial","refs":["T20","T21","T22","T23","T24","T25","T27","T28"],"routes":["R02"],"path":[[995.73,401.5],[1002.89,401.5],[1011.84,399.71]]},
  {"id":"ES","en":"South around the church block","ar":"جنوباً حول مباني الكنيسة","kind":"trial","refs":["W41","W75","T08","T26","T20","T27"],"routes":["R02","R16"],"path":[[1008.26,424.77],[1008.26,430.14],[1008.26,437.3],[1006.47,444.46],[1004.68,449.83],[999.31,453.41],[992.15,458.78],[983.2,464.15]]},
  {"id":"out","en":"From the crossing","ar":"من التقاطع","kind":"trial","refs":["W17","W57","W58","S41","S42","S47"],"routes":["R03"],"path":[[958.14,478.47],[963.51,480.26],[967.09,478.47]]},
  {"id":"bend","en":"Northern bend","ar":"المنعطف الشمالي","kind":"trial","refs":["W17","W57","W58","S41","S42","S47"],"routes":["R03"],"path":[[967.09,478.47],[968.88,474.89],[968.88,467.73],[968.88,464.15]]},
  {"id":"across","en":"East along the block","ar":"شرقاً على امتداد المباني","kind":"trial","refs":["W17","W57","W58","S41","S42","S47"],"routes":["R03"],"path":[[968.88,464.15],[976.04,464.15],[981.41,464.15],[984.99,465.94]]},
  {"id":"down","en":"Southern return","ar":"العودة جنوباً","kind":"trial","refs":["W17","W57","W58","S41","S42","S47"],"routes":["R03"],"path":[[984.99,465.94],[984.99,473.1],[986.78,482.05]]},
  {"id":"diagonal","en":"Alternative diagonal","ar":"المسار المائل البديل","kind":"gap","refs":["W17","W57","W58","S41","S42","S47"],"routes":["R03"],"path":[[984.99,465.94],[992.15,462.36],[1001.1,455.2]]},
  {"id":"south","en":"Southern side street","ar":"الشارع الجانبي الجنوبي","kind":"trial","refs":["W17","W57","W58","S41","S42","S47"],"routes":["R03"],"path":[[1002.89,480.26],[1004.68,492.79]]},
  {"id":"east1","en":"East to the side street","ar":"شرقاً إلى الشارع الجانبي","kind":"trial","refs":["W17","W58","S41"],"routes":["R03"],"path":[[986.78,482.05],[1002.89,480.26]]},
  {"id":"east2","en":"Towards the eastern edge","ar":"نحو الطرف الشرقي","kind":"trial","refs":["S40","S41","S42","S47"],"routes":["R03"],"path":[[1002.89,480.26],[1013.63,480.26],[1024.37,478.47]]},
  {"id":"DG","en":"Inbound Drayb approach","ar":"الدخول من جهة باب الدريب","kind":"probable","refs":["D05","D13","D14","D41"],"routes":["R04","R05"],"path":[[1013.63,601.98],[1004.68,598.4],[999.31,596.61]]},
  {"id":"DM","en":"Bend to the northern arm","ar":"من المنعطف إلى الفرع الشمالي","kind":"probable","refs":["D01","D13","D14","D35","D36"],"routes":["R04","R05"],"path":[[999.31,596.61],[997.52,596.61]]},
  {"id":"DN","en":"Northern arm to the fork","ar":"من الفرع الشمالي إلى المفترق","kind":"probable","refs":["D01","D13","D14","D35","D36"],"routes":["R04","R05"],"path":[[997.52,596.61],[990.36,598.4],[977.83,601.98],[972.46,603.77]]},
  {"id":"DF","en":"Fork to the oven block","ar":"من المفترق إلى أبنية الفرن","kind":"probable","refs":["D01","D13","D14","D35","D36"],"routes":["R04","R05"],"path":[[972.46,603.77],[963.51,605.56],[947.4,607.35]]},
  {"id":"DE","en":"Two Minarets road, eastern section","ar":"الجزء الشرقي من طريق تحت المئذنتين","kind":"probable","refs":["D01","D13","D27","D28","D09"],"routes":["R04","R05"],"path":[[947.4,607.35],[936.66,609.14]]},
  {"id":"DW","en":"Two Minarets road, western section","ar":"الجزء الغربي من طريق تحت المئذنتين","kind":"probable","refs":["D01","D13","D27","D28","D09"],"routes":["R04"],"path":[[936.66,609.14],[927.71,609.14]]},
  {"id":"DA","en":"Al-Abrār frontage trial","ar":"واجهة جامع الأبرار المحتملة","kind":"probable","refs":["D13","D04","D34"],"routes":["R04"],"path":[[927.71,609.14],[918.76,609.14],[911.6,609.14],[904.44,609.14]]},
  {"id":"DX","en":"Western end of the broad road","ar":"الطرف الغربي من الشارع العريض","kind":"probable","refs":["D13","D14"],"routes":["R04"],"path":[[904.44,609.14],[899.07,609.14],[890.12,605.56]]},
  {"id":"DS","en":"Western southbound opening","ar":"المدخل الغربي المتّجه جنوباً","kind":"trial","refs":["D02","D03","D29","D30","D31","D55","D56","D04","D32","D33","D34"],"routes":["R04"],"path":[[904.44,609.14],[904.44,614.51],[906.23,621.67]]},
  {"id":"W45","en":"Western oven opening","ar":"المدخل الغربي قرب الفرن","kind":"trial","refs":["D09","D17","D18","D58","D43"],"routes":["R04"],"path":[[927.71,609.14],[927.71,598.4],[925.92,587.66],[924.13,578.71],[922.34,569.76],[920.55,562.6]]},
  {"id":"M45","en":"Middle opening","ar":"المدخل الأوسط","kind":"trial","refs":["D09","D17","D18","D58","D43"],"routes":["R04"],"path":[[936.66,609.14],[936.66,601.98],[938.45,594.82]]},
  {"id":"E45","en":"Eastern opening to cross lane","ar":"المدخل الشرقي إلى الزقاق العرضي","kind":"trial","refs":["D09","D17","D18","D58","D43"],"routes":["R04"],"path":[[947.4,607.35],[947.4,596.61],[947.4,589.45]]},
  {"id":"Etip","en":"Eastern opening beyond cross lane","ar":"امتداد المدخل الشرقي بعد الزقاق العرضي","kind":"trial","refs":["D09","D17","D18","D58","D43"],"routes":["R04"],"path":[[947.4,589.45],[947.4,587.66],[945.61,578.71],[943.82,567.97]]},
  {"id":"EF","en":"Cross lane towards the fork","ar":"الزقاق العرضي نحو المفترق","kind":"trial","refs":["D09","D18","D58"],"routes":["R04"],"path":[[947.4,589.45],[956.35,589.45],[963.51,589.45],[972.46,587.66]]},
  {"id":"F45","en":"Next opening east","ar":"المدخل التالي شرقاً","kind":"trial","refs":["D09","D18","D58"],"routes":["R04"],"path":[[972.46,603.77],[972.46,594.82],[972.46,587.66]]},
  {"id":"NA","en":"Northern arm by the first turn","ar":"الفرع الشمالي قرب المنعطف الأول","kind":"trial","refs":["D07","D41","D14"],"routes":["R04","R05"],"path":[[997.52,596.61],[997.52,589.45],[999.31,576.92]]},
  {"id":"SA","en":"First Shamsī Pasha turn","ar":"منعطف شمسي باشا الأول","kind":"trial","refs":["D07","D16","D41","D71","D72","D04","D34"],"routes":["R05"],"path":[[999.31,596.61],[999.31,607.35],[999.31,610.93],[993.94,616.3],[988.57,618.09],[970.67,619.88]]},
  {"id":"SB","en":"Second Shamsī Pasha turn","ar":"منعطف شمسي باشا الثاني","kind":"trial","refs":["D07","D16","D41","D04","D32","D33","D34","D57"],"routes":["R04","R05"],"path":[[936.66,609.14],[936.66,612.72]]},
  {"id":"SL","en":"Separate southern lane","ar":"الزقاق الجنوبي المنفصل","kind":"trial","refs":["D08","D42","D73"],"routes":["R05"],"path":[[940.24,619.88],[940.24,627.04],[942.03,637.78]]},
  {"id":"JB","en":"Jamāl al-Dīn vicinity to the church quarter","ar":"من جوار جمال الدين إلى حيّ الكنائس","kind":"trial","refs":["M01","M02","M31","M33","H29"],"routes":["R06","R07"],"path":[[832.84,517.85],[836.42,503.53],[847.16,482.05]]},
  {"id":"JM","en":"Eastward street by the school block","ar":"الشارع المتّجه شرقاً بجانب المدرسة","kind":"gap","refs":["M33","H29","M31"],"routes":["R06"],"path":[[832.84,517.85],[834.63,516.06],[845.37,519.64],[856.11,521.43]]},
  {"id":"MB","en":"Possible continuation towards the bath","ar":"امتداد محتمل نحو الحمّام","kind":"gap","refs":["M33","H29","M34"],"routes":["R06"],"path":[[856.11,521.43],[857.9,516.06],[868.64,514.27],[884.75,514.27],[909.81,514.27]]},
  {"id":"ChurchBase","en":"From the school side to the south turn","ar":"من جهة المدرسة إلى المنعطف الجنوبي","kind":"trial","refs":["C19","C20","S17","S18","C21"],"routes":["R07"],"path":[[847.16,482.05],[852.53,474.89]]},
  {"id":"ChurchRise","en":"South turn to middle turn","ar":"من المنعطف الجنوبي إلى الأوسط","kind":"trial","refs":["C19","C20","S17","S18","C21"],"routes":["R07"],"path":[[852.53,474.89],[861.48,458.78],[865.06,451.62]]},
  {"id":"CQ","en":"Between the middle and north turns","ar":"بين المنعطفين الأوسط والشمالي","kind":"trial","refs":["C19","C20","S17","S18","C21","B01","B28"],"routes":["R07"],"path":[[865.06,451.62],[872.22,435.51]]},
  {"id":"ChurchTop","en":"North turn to the first junction","ar":"من المنعطف الشمالي إلى التقاطع الأول","kind":"trial","refs":["C19","C20","S17","S18","C21","B28","B31"],"routes":["R07"],"path":[[872.22,435.51],[874.01,428.35]]},
  {"id":"ChurchN","en":"North turn below the first junction","ar":"المنعطف الشمالي قبل التقاطع الأول","kind":"trial","refs":["C19","C20","S17","S18","C21"],"routes":["R07"],"path":[[872.22,435.51],[879.38,439.09],[886.54,439.09]]},
  {"id":"ChurchM","en":"Middle turn towards the church block","ar":"المنعطف الأوسط نحو أبنية الكنيسة","kind":"trial","refs":["C19","C20","S17","S18","C21"],"routes":["R07"],"path":[[865.06,451.62],[868.64,453.41],[877.59,456.99]]},
  {"id":"ChurchS","en":"South side of the church block","ar":"الجانب الجنوبي من أبنية الكنيسة","kind":"trial","refs":["C19","C20","S17","S18","C21","M05","N07","N08"],"routes":["R07"],"path":[[852.53,474.89],[863.27,478.47],[872.22,476.68],[884.75,476.68],[904.44,474.89]]},
  {"id":"CS","en":"Church street towards al-Sirāj, first section","ar":"الجزء الأول من شارع الكنيسة نحو السراج","kind":"probable","refs":["C19","C20","W10","W12","W19"],"routes":["R07","R16"],"path":[[874.01,428.35],[897.28,440.88]]},
  {"id":"SJ","en":"Church street towards al-Sirāj, second section","ar":"الجزء الثاني من شارع الكنيسة نحو السراج","kind":"probable","refs":["C19","C20","W10","W12","W19"],"routes":["R07","R16"],"path":[[897.28,440.88],[916.97,439.09]]},
  {"id":"FM","en":"East side of the church quarter","ar":"الجانب الشرقي من حيّ الكنائس","kind":"trial","refs":["C19","C20","S17","S18","C21"],"routes":["R07"],"path":[[897.28,440.88],[900.86,456.99],[904.44,474.89]]},
  {"id":"ChurchFoot","en":"Southern link by the church quarter","ar":"الوصلة الجنوبية عند حيّ الكنائس","kind":"gap","refs":["C20","M05","N07","N08","N10"],"routes":["R07"],"path":[[904.44,474.89],[924.13,474.89]]},
  {"id":"ChurchReturn","en":"Al-Sirāj south arm","ar":"الفرع الجنوبي للسراج","kind":"trial","refs":["W01","W10","W11","W12"],"routes":["R07"],"path":[[916.97,439.09],[924.13,474.89]]},
  {"id":"MQ","en":"Muqayṣila fork towards Ghufayla","ar":"من مفترق المقيصلة نحو الغفيلة","kind":"trial","refs":["M01","M02","M36","S03","S04"],"routes":["R08"],"path":[[832.84,517.85],[840.0,532.17],[845.37,551.86],[850.74,562.6]]},
  {"id":"MH","en":"Western street towards the market","ar":"الشارع الغربي نحو السوق","kind":"trial","refs":["M02","K20","K35"],"routes":["R07","R08"],"path":[[832.84,517.85],[811.36,526.8],[800.62,521.43],[786.3,512.48],[764.82,507.11],[741.55,501.74]]},
  {"id":"KD","en":"Later continuation to the Drayb road","ar":"امتداد متأخّر إلى طريق الدريب","kind":"gap","refs":["S03","D13","D14"],"routes":["R08"],"path":[[850.74,562.6],[861.48,580.5],[872.22,598.4],[879.38,603.77],[890.12,605.56]]},
  {"id":"QasrWest","en":"Western approach by the Syriac church","ar":"المدخل الغربي بجانب كنيسة السريان","kind":"trial","refs":["M18","M37","B27","B28","B01","B31","H19","H20","M15","M16","M17"],"routes":["R07","R16"],"path":[[840.0,430.14],[850.74,428.35],[859.69,426.56],[866.85,426.56],[874.01,428.35]]},
  {"id":"QW","en":"Western opening","ar":"المدخل الغربي","kind":"trial","refs":["N01","N02","N13"],"routes":["R09"],"path":[[814.94,390.76],[834.63,381.81]]},
  {"id":"QF","en":"Palace-side fork","ar":"المفترق بجانب القصر","kind":"trial","refs":["N01","N02","H64","N17"],"routes":["R09"],"path":[[834.63,381.81],[840.0,383.6],[850.74,387.18],[861.48,383.6]]},
  {"id":"QP","en":"Two hundred steps eastward","ar":"مئتا خطوة شرقاً","kind":"trial","refs":["D10","D19","D20","D11","D46","D12"],"routes":["R09"],"path":[[861.48,383.6],[872.22,380.02],[879.38,374.65],[895.49,372.86],[906.23,376.44],[918.76,371.07],[936.66,363.91]]},
  {"id":"QN","en":"Northern alternative","ar":"المسار الشمالي البديل","kind":"trial","refs":["N01","N02","H64"],"routes":["R09"],"path":[[834.63,381.81],[841.79,378.23],[848.95,374.65],[861.48,369.28]]},
  {"id":"QT","en":"Between two later samples","ar":"بين مقطعين من المخطط المتأخّر","kind":"gap","refs":["D10","T05"],"routes":["R09"],"path":[[936.66,363.91],[942.03,362.12],[947.4,360.33]]},
  {"id":"MK","en":"Great Mosque to the upper lane","ar":"من الجامع الكبير إلى الزقاق العلوي","kind":"trial","refs":["K11","K12","K14","K15","K16","K17","K18"],"routes":["R10","R11"],"path":[[652.05,385.39],[655.63,394.34]]},
  {"id":"MK2","en":"Between the market branches","ar":"بين فروع السوق","kind":"trial","refs":["K14","K30","K31"],"routes":["R10","R11"],"path":[[655.63,394.34],[655.63,399.71],[657.42,401.5]]},
  {"id":"MK3","en":"South to the cross street","ar":"جنوباً إلى الشارع العرضي","kind":"trial","refs":["K11","K12","K14","K15","K16","K17","K18"],"routes":["R10","R11"],"path":[[657.42,401.5],[659.21,414.03]]},
  {"id":"MS","en":"South through the markets","ar":"جنوباً عبر الأسواق","kind":"trial","refs":["K19","K30"],"routes":["R10","R11","R13"],"path":[[659.21,414.03],[664.58,430.14]]},
  {"id":"HG","en":"Western cross street","ar":"الشارع العرضي الغربي","kind":"trial","refs":["K16","H06","K42","K43"],"routes":["R10","R13"],"path":[[630.57,419.4],[643.1,417.61]]},
  {"id":"HG2","en":"West to middle row","ar":"من الصفّ الغربي إلى الأوسط","kind":"trial","refs":["K11","K12","K14","K15","K16","K17","K18"],"routes":["R10","R13"],"path":[[643.1,417.61],[648.47,417.61]]},
  {"id":"MG","en":"Middle to east row","ar":"من الصفّ الأوسط إلى الشرقي","kind":"trial","refs":["K16","K45","K48","K51"],"routes":["R10","R13"],"path":[[648.47,417.61],[655.63,415.82]]},
  {"id":"MG2","en":"East row to main aisle","ar":"من الصفّ الشرقي إلى الممرّ الرئيسي","kind":"trial","refs":["K11","K12","K14","K15","K16","K17","K18"],"routes":["R10","R13"],"path":[[655.63,415.82],[659.21,414.03]]},
  {"id":"MW1","en":"Western row","ar":"الصفّ الغربي","kind":"trial","refs":["K11","K12","K14","K15","K16","K17","K18"],"routes":["R10"],"path":[[643.1,417.61],[641.31,408.66],[637.73,397.92]]},
  {"id":"MW2","en":"Middle row","ar":"الصفّ الأوسط","kind":"trial","refs":["K11","K12","K14","K15","K16","K17","K18"],"routes":["R10"],"path":[[648.47,417.61],[646.68,405.08],[646.68,396.13]]},
  {"id":"MW3","en":"Eastern row","ar":"الصفّ الشرقي","kind":"trial","refs":["K11","K12","K14","K15","K16","K17","K18"],"routes":["R10"],"path":[[655.63,415.82],[653.84,405.08],[650.26,396.13]]},
  {"id":"MT1","en":"Upper lane west","ar":"القسم الغربي من الزقاق العلوي","kind":"trial","refs":["K11","K12","K14","K15","K16","K17","K18"],"routes":["R10"],"path":[[637.73,397.92],[646.68,396.13]]},
  {"id":"MT2","en":"Upper lane middle","ar":"القسم الأوسط من الزقاق العلوي","kind":"trial","refs":["K11","K12","K14","K15","K16","K17","K18"],"routes":["R10"],"path":[[646.68,396.13],[650.26,396.13]]},
  {"id":"MT3","en":"Upper lane east","ar":"القسم الشرقي من الزقاق العلوي","kind":"trial","refs":["K11","K12","K14","K15","K16","K17","K18"],"routes":["R10"],"path":[[650.26,396.13],[655.63,394.34]]},
  {"id":"MC","en":"Lower approach to eastern market","ar":"الطريق السفلي إلى السوق الشرقي","kind":"trial","refs":["K14","K15","K17","K31"],"routes":["R10"],"path":[[659.21,414.03],[669.95,412.24]]},
  {"id":"MC1","en":"Turn north to the east fork","ar":"المنعطف شمالاً إلى المفترق الشرقي","kind":"trial","refs":["K14","K15","K17","K31"],"routes":["R10","R11"],"path":[[669.95,412.24],[673.53,401.5]]},
  {"id":"MC2","en":"Approach to the southeast road","ar":"المدخل إلى الطريق الجنوبي الشرقي","kind":"trial","refs":["K14","K30","K31"],"routes":["R10"],"path":[[673.53,401.5],[677.11,390.76]]},
  {"id":"ME","en":"Eastward branch beneath the Great Mosque","ar":"الفرع الشرقي أسفل الجامع الكبير","kind":"trial","refs":["K30","K31","K32","K45","K46"],"routes":["R10","R11"],"path":[[657.42,401.5],[666.37,401.5],[673.53,401.5]]},
  {"id":"SK","en":"Great Mosque to the first fork","ar":"من الجامع الكبير إلى المفترق الأول","kind":"gap","refs":["K01","K02","K03","K10","H01","X20"],"routes":["R10"],"path":[[652.05,385.39],[677.11,390.76]]},
  {"id":"SEMarket","en":"Along the southeast side of the Great Mosque","ar":"محاذاة الجانب الجنوبي الشرقي للجامع الكبير","kind":"trial","refs":["K16","K45","K46","K48"],"routes":["R10"],"path":[[677.11,390.76],[686.06,394.34],[698.59,397.92],[707.54,397.92]]},
  {"id":"EMarket","en":"Minor lane beyond the mosque block","ar":"زقاق صغير بعد أبنية الجامع","kind":"trial","refs":["K16","K45","K46"],"routes":["R10"],"path":[[707.54,397.92],[711.12,390.76],[716.49,387.18],[723.65,387.18],[734.39,388.97]]},
  {"id":"SM","en":"South from the market blocks","ar":"جنوباً من أبنية السوق","kind":"trial","refs":["K19","K20","K35","K39"],"routes":["R10","R11","R13"],"path":[[664.58,430.14],[673.53,437.3],[675.32,448.04]]},
  {"id":"SM2","en":"Between the southern crossings","ar":"بين التقاطعين الجنوبيين","kind":"trial","refs":["K19","K20","K35","K39"],"routes":["R10","R11"],"path":[[675.32,448.04],[678.9,460.57]]},
  {"id":"SM3","en":"To the southern market approach","ar":"إلى المدخل الجنوبي للسوق","kind":"trial","refs":["K19","K20","K35","K39"],"routes":["R11"],"path":[[678.9,460.57],[680.69,476.68],[678.9,498.16]]},
  {"id":"QSouth","en":"Diagonal from the eastern market turn","ar":"المسار المائل من المنعطف الشرقي للسوق","kind":"trial","refs":["K16","K45","K46","K48"],"routes":["R10","R11"],"path":[[669.95,412.24],[677.11,424.77],[684.27,435.51],[687.85,448.04]]},
  {"id":"QCross","en":"Upper crossing below the market rows","ar":"التقاطع العلوي أسفل صفوف السوق","kind":"trial","refs":["K16","K45","K46","K48"],"routes":["R10"],"path":[[675.32,448.04],[687.85,448.04]]},
  {"id":"QTurn","en":"From the diagonal to the lower crossing","ar":"من المسار المائل إلى التقاطع السفلي","kind":"trial","refs":["K16","K45","K46","K48"],"routes":["R10","R11"],"path":[[687.85,448.04],[693.22,455.2],[700.38,460.57]]},
  {"id":"QLower","en":"Lower eastward crossing","ar":"التقاطع السفلي باتجاه الشرق","kind":"trial","refs":["K16","K45","K46","K48"],"routes":["R10","R11"],"path":[[678.9,460.57],[700.38,460.57]]},
  {"id":"QWest","en":"Westward continuation below the rows","ar":"الامتداد الغربي أسفل الصفوف","kind":"trial","refs":["K42","K43","H05","H06","H07","V35"],"routes":["R13"],"path":[[675.32,448.04],[666.37,448.04],[652.05,446.25],[641.31,444.46],[634.15,446.25]]},
  {"id":"SC","en":"Clock approach","ar":"الطريق إلى الساعة","kind":"trial","refs":["K01","X20"],"routes":["R10","R15"],"path":[[644.89,303.05],[644.89,315.58]]},
  {"id":"SX","en":"South to the second turn","ar":"جنوباً إلى المنعطف الثاني","kind":"trial","refs":["K01","X20"],"routes":["R10","R15"],"path":[[644.89,315.58],[648.47,335.27]]},
  {"id":"SG","en":"Sūq gate search","ar":"منطقة البحث عن باب السوق","kind":"trial","refs":["K01","K02","K03","K04","X20"],"routes":["R10"],"path":[[648.47,335.27],[650.26,358.54],[652.05,385.39]]},
  {"id":"AB","en":"West to the Abū Lubāda search area","ar":"غرباً نحو منطقة البحث عن أبي لبادة","kind":"trial","refs":["K19","K20","K35","K36"],"routes":["R11"],"path":[[741.55,501.74],[723.65,501.74],[709.33,498.16],[696.8,496.37],[678.9,498.16]]},
  {"id":"SS","en":"Sibāʿ approach to the crossing","ar":"من جهة باب السباع إلى التقاطع","kind":"trial","refs":["S22","S23","K19","K20"],"routes":["R11"],"path":[[718.28,584.08],[716.49,564.39],[721.86,550.07],[730.81,532.17],[736.18,514.27],[741.55,501.74]]},
  {"id":"SCit","en":"From the eastward lane to the hillside fork","ar":"من الزقاق الشرقي إلى مفترق التلّة","kind":"trial","refs":["S22","S23","S09","S10"],"routes":["R11","R14"],"path":[[730.81,644.94],[723.65,623.46]]},
  {"id":"SN","en":"Citadel-side northbound street","ar":"الشارع المتّجه شمالاً بجانب القلعة","kind":"trial","refs":["S22","S23","S09","S10"],"routes":["R11","R14"],"path":[[723.65,623.46],[720.07,607.35],[718.28,584.08]]},
  {"id":"TM","en":"Turkmān side to the fork","ar":"من جهة باب التركمان إلى المفترق","kind":"trial","refs":["V05","V06","V22","V23","H74"],"routes":["R12","R14"],"path":[[616.25,609.14],[635.94,601.98],[646.68,598.4]]},
  {"id":"TM2","en":"From the fork to the northbound street","ar":"من المفترق إلى الشارع المتّجه شمالاً","kind":"trial","refs":["V05","V06","V22","V23","H74"],"routes":["R12","R14"],"path":[[646.68,598.4],[659.21,593.03],[684.27,584.08],[718.28,584.08]]},
  {"id":"TG","en":"Eastern approach to Ghufayla","ar":"الطريق الشرقي إلى الغفيلة","kind":"trial","refs":["H74","S03","S04","S05"],"routes":["R12"],"path":[[718.28,584.08],[739.76,578.71],[755.87,573.34],[759.45,560.81],[777.35,562.6],[804.2,564.39],[823.89,567.97],[838.21,564.39]]},
  {"id":"TR","en":"Tripoli road approach","ar":"مدخل طريق طرابلس","kind":"trial","refs":["X16","X17","X18","X27"],"routes":["R13","R15"],"path":[[498.11,453.41],[464.1,464.15],[433.67,471.31],[396.08,485.63],[362.07,499.95],[328.06,521.43],[303.0,537.54]]},
  {"id":"HO","en":"Outer approach to Hūd","ar":"الطريق الخارجي إلى باب هود","kind":"trial","refs":["X16","H06"],"routes":["R13"],"path":[[498.11,453.41],[517.8,446.25],[541.07,439.09]]},
  {"id":"HJ","en":"Hūd junction","ar":"تقاطع باب هود","kind":"probable","refs":["X16","H06"],"routes":["R13","R15"],"path":[[541.07,439.09],[551.81,437.3]]},
  {"id":"HI","en":"Hūd inner street","ar":"الشارع الداخلي عند باب هود","kind":"probable","refs":["X16","H06","V35"],"routes":["R13"],"path":[[551.81,437.3],[567.92,433.72],[584.03,430.14],[594.77,426.56]]},
  {"id":"HM","en":"East towards the market","ar":"شرقاً نحو السوق","kind":"trial","refs":["V35","H05","H06","H07","K16","K42","K43"],"routes":["R13"],"path":[[594.77,426.56],[609.09,422.98],[630.57,419.4]]},
  {"id":"HK","en":"Southern circuit comparison","ar":"مقارنة مع الطريق الدائري الجنوبي","kind":"trial","refs":["X12","X13","X14"],"routes":["R13"],"path":[[541.07,439.09],[544.65,476.68],[546.44,501.74],[553.6,528.59],[566.13,551.86],[585.82,582.29]]},
  {"id":"HD","en":"Towards the site associated with Diḥya","ar":"نحو الموضع المنسوب إلى دحية","kind":"trial","refs":["V05","V06","V07","X13"],"routes":["R13"],"path":[[585.82,582.29],[598.35,571.55],[614.46,566.18]]},
  {"id":"AT","en":"Western street by al-Zāwiya","ar":"الشارع الغربي بجانب الزاوية","kind":"trial","refs":["H45","V26","V29","V31","V04"],"routes":["R13"],"path":[[678.9,498.16],[662.79,501.74],[639.52,503.53]]},
  {"id":"AT2","en":"North towards the cross street","ar":"شمالاً نحو الشارع العرضي","kind":"trial","refs":["H45","V26","V29","V31","V04"],"routes":["R13"],"path":[[639.52,503.53],[637.73,487.42],[634.15,446.25]]},
  {"id":"AT3","en":"Upper end of the western approach","ar":"الطرف العلوي للمدخل الغربي","kind":"trial","refs":["V04","K42","K43","H06"],"routes":["R13"],"path":[[634.15,446.25],[630.57,419.4]]},
  {"id":"HW","en":"South from the inner Hūd street","ar":"جنوباً من شارع باب هود الداخلي","kind":"trial","refs":["H05","H06","H07","V35","V04"],"routes":["R13"],"path":[[594.77,426.56],[598.35,444.46],[603.72,471.31],[609.09,499.95]]},
  {"id":"HW2","en":"East from the western turn","ar":"شرقاً من المنعطف الغربي","kind":"trial","refs":["V04","V26","V29","V31"],"routes":["R13"],"path":[[609.09,499.95],[625.2,503.53],[639.52,503.53]]},
  {"id":"FN","en":"Inner eastward lane trial","ar":"مسار محتمل للزقاق الداخلي المتّجه شرقاً","kind":"trial","refs":["S07","S08","S33","S14","S15","S35"],"routes":["R14"],"path":[[730.81,644.94],[759.45,652.1],[775.56,653.89],[791.67,655.68],[822.1,655.68],[840.0,655.68]]},
  {"id":"FNE","en":"Inner lane by the mosque symbol","ar":"الزقاق الداخلي قرب رمز الجامع","kind":"trial","refs":["S13","S14","S15","S20","S35"],"routes":["R14"],"path":[[840.0,655.68],[852.53,653.89],[877.59,650.31],[899.07,646.73]]},
  {"id":"FMid","en":"Middle alignment towards Shaykh Saʿd","ar":"المسار الأوسط نحو الشيخ سعد","kind":"trial","refs":["S13","S14","S20","S24","S36"],"routes":["R14"],"path":[[737.97,668.21],[759.45,664.63],[775.56,664.63],[791.67,664.63],[822.1,666.42],[840.0,666.42]]},
  {"id":"FMidE","en":"Middle alignment east of the link","ar":"المسار الأوسط إلى الشرق من الوصلة","kind":"trial","refs":["S13","S14","S20","S24","S36"],"routes":["R14"],"path":[[840.0,666.42],[854.32,666.42],[877.59,662.84],[899.07,661.05]]},
  {"id":"FLink","en":"Cross street west of the mosque symbol","ar":"الشارع العرضي غرب رمز الجامع","kind":"trial","refs":["S13","S14","S15","S20","S35"],"routes":["R14"],"path":[[840.0,666.42],[840.0,661.05],[840.0,655.68]]},
  {"id":"FS","en":"Southern comparison","ar":"المسار الجنوبي المقارن","kind":"trial","refs":["S07","S13","S14"],"routes":["R14"],"path":[[732.6,678.95],[759.45,678.95],[777.35,678.95],[791.67,678.95],[823.89,678.95],[841.79,678.95],[854.32,678.95],[879.38,677.16]]},
  {"id":"CT","en":"City side of the citadel","ar":"جهة المدينة من القلعة","kind":"trial","refs":["X09","X10","X45","X46","S09"],"routes":["R14"],"path":[[730.81,644.94],[734.39,652.1],[737.97,668.21]]},
  {"id":"CitBend","en":"Around the northern shoulder of the citadel","ar":"حول الطرف الشمالي من القلعة","kind":"trial","refs":["X09","X10","X11","X45","X46","S09"],"routes":["R14"],"path":[[646.68,598.4],[664.58,600.19],[675.32,601.98],[687.85,605.56],[698.59,609.14],[709.33,616.3],[714.7,621.67],[723.65,623.46]]},
  {"id":"TN","en":"Northern Takiyya comparison","ar":"الطريق الشمالي قرب التكية","kind":"trial","refs":["X21","X22","X23","X24"],"routes":["R15"],"path":[[644.89,315.58],[626.99,324.53],[600.14,333.48],[591.19,338.85],[603.72,362.12]]},
  {"id":"TS","en":"Southern Takiyya comparison","ar":"الطريق الجنوبي قرب التكية","kind":"trial","refs":["X21","X22","X25","X58"],"routes":["R15"],"path":[[648.47,335.27],[648.47,338.85],[623.41,351.38],[603.72,362.12]]},
  {"id":"TK","en":"Towards the inner western road","ar":"نحو الطريق الداخلي الغربي","kind":"trial","refs":["X21","X22","X16"],"routes":["R15"],"path":[[603.72,362.12],[609.09,372.86],[614.46,383.6],[623.41,397.92],[618.04,397.92]]},
  {"id":"TW","en":"West to the Hūd crossing","ar":"غرباً إلى تقاطع باب هود","kind":"trial","refs":["X16","X21"],"routes":["R15"],"path":[[618.04,397.92],[596.56,403.29],[585.82,405.08],[576.87,408.66],[567.92,415.82],[558.97,421.19],[555.39,426.56],[551.81,437.3]]},
  {"id":"KH","en":"Northern approach towards Khālid","ar":"الطريق الشمالي نحو مقام خالد","kind":"trial","refs":["X52","X53","X54","H21","H22"],"routes":["R15"],"path":[[644.89,303.05],[653.84,290.52],[662.79,276.2],[671.74,227.87],[680.69,184.91],[687.85,152.69],[691.43,133.0]]},
  {"id":"WestUpper","en":"North junction to the merge","ar":"من التقاطع الشمالي إلى الملتقى","kind":"trial","refs":["W01","W19","S54","W40","W41","B28","B31"],"routes":["R16"],"path":[[798.83,431.93],[807.78,431.93],[818.52,431.93],[825.68,431.93]]},
  {"id":"WestLower","en":"South junction to the merge","ar":"من التقاطع الجنوبي إلى الملتقى","kind":"trial","refs":["W01","W19","S54","W40","W41","B28","B31"],"routes":["R16"],"path":[[797.04,440.88],[805.99,439.09],[813.15,437.3],[825.68,431.93]]},
  {"id":"WestLink","en":"Between the two western openings","ar":"بين المدخلين الغربيين","kind":"trial","refs":["W01","W19","S54","W40","W41","B28","B31"],"routes":["R16"],"path":[[798.83,431.93],[797.04,440.88]]},
  {"id":"WestCommon","en":"Shared approach to the Syriac church block","ar":"الطريق المشترك نحو كنيسة السريان","kind":"trial","refs":["W01","W19","S54","W40","W41","B28","B31"],"routes":["R16"],"path":[[825.68,431.93],[831.05,431.93],[840.0,430.14]]},
  {"id":"U01","en":"Judge’s enclosure to the press","ar":"من حوش القاضي إلى المعصرة","kind":"unplaced","refs":["D06","D38","D39","D40"],"routes":["R05"],"note":"The gate and square lack a defensible position.","noteAr":"لم تتحدّد بوّابة الحوش ولا الساحة."},
  {"id":"U02","en":"Covered passage near the bath","ar":"دهليز قرب الحمّام","kind":"unplaced","refs":["M33","H29"],"routes":["R06"],"note":"The street names survive but the passage has no fixed mouths.","noteAr":"بقيت أسماء الشوارع ولم يتحدّد طرفا الدهليز."},
  {"id":"U03","en":"Raʾs al-Misṭaḥ branch","ar":"فرع رأس المسطاح","kind":"unplaced","refs":["N09","N10","N23"],"routes":["R07"],"note":"The named gateway does not establish a trajectory.","noteAr":"ذكر البوّابة لا يكفي لتحديد المسار."},
  {"id":"U04","en":"Press to Yūsuf Ṭayyār lane","ar":"من المعصرة إلى زقاق يوسف الطيّار","kind":"unplaced","refs":["D12","D22","D47","D48"],"routes":["R09"],"note":"West of the press, blind passage entered northwards.","noteAr":"يقع الدهليز غير النافذ غربي المعصرة ويدخل إليه شمالاً."},
  {"id":"U05","en":"Interior trades and khan gateway","ar":"المهن داخل السوق وباب الخان","kind":"unplaced","refs":["K03","K15","K16","K17"],"routes":["R10"],"note":"The later rows are measurable. Their trade names and the position of the khan door remain unresolved.","noteAr":"تظهر الصفوف على المخطط المتأخّر. توزيع الحرف وموضع باب الخان غير مؤكّدين."},
  {"id":"U06","en":"Al-Khammāra feeder","ar":"مدخل الخمّارة","kind":"unplaced","refs":["K23","K40","K41"],"routes":["R11"],"note":"Southbound but no coordinates for the two houses.","noteAr":"الطريق يتّجه جنوباً لكنّ موضع الدارين غير معروف."},
  {"id":"U07","en":"Gardeners’ blind lane","ar":"زقاق البساتنة غير النافذ","kind":"unplaced","refs":["S30","S31","S32"],"routes":["R13"],"note":"South of the mufti’s house. West and south describe two doors.","noteAr":"يقع جنوبي دار المفتي. يتعلّق وصف الجنوب والغرب ببابين مختلفين."},
  {"id":"U08","en":"Citadel entrance","ar":"مدخل القلعة","kind":"unplaced","refs":["X45","X46","X47","X48"],"routes":["R14"],"note":"The tower entrance lacks a plan position.","noteAr":"لم يتحدّد مدخل البرج على المخطط."},
  {"id":"U09","en":"Kaʿb to Jaʿfar","ar":"من كعب إلى جعفر","kind":"unplaced","refs":["D23","D24","D25","D50","D51"],"routes":["R15"],"note":"The proposed locations disagree with the reported separation of a hundred paces.","noteAr":"لا تتّفق المواضع المقترحة مع المسافة المذكورة بين المقامين وهي مئة خطوة."},
  {"id":"U10","en":"Ṣawmaʿa and Sulaymān","ar":"الصومعة والشيخ سليمان","kind":"unplaced","refs":["X17","X18","X19"],"routes":["R15"],"note":"Two radial distances and one separation give no unique path.","noteAr":"لا تكفي المسافات الثلاث لتعيين طريق واحد."},
  {"id":"U11","en":"Western barracks","ar":"القشلات الغربية","kind":"unplaced","refs":["X27","X28","X31","X50","X51"],"routes":["R15"],"note":"No fixed origin for the 285 paces north.","noteAr":"لا نعرف نقطة البداية للمسافة المذكورة وهي ٢٨٥ خطوة شمالاً."},
  {"id":"U12","en":"Street runoff","ar":"تصريف مياه الشارع","kind":"unplaced","refs":["X32","X33"],"routes":["R15"],"note":"Westward below the wall, exits unknown.","noteAr":"يسير الماء غرباً تحت السور ولا نعرف المخارج."},
  {"id":"U13","en":"Garden channel","ar":"قناة البساتين","kind":"unplaced","refs":["X34","X35","X36","H27","H28"],"routes":["R15"],"note":"Mawlawiyya to Takiyya to gardens. Neither approach road is a canal.","noteAr":"من المولوية إلى التكية ثمّ البساتين. لا يصحّ اتّخاذ أيّ من الطريقين مساراً للقناة."},
  {"id":"U14","en":"Former conduit","ar":"القناة القديمة","kind":"unplaced","refs":["X37","X10"],"routes":["R15"],"note":"Reported remains at the citadel ditch. Course unknown.","noteAr":"ورد ذكر بقايا القناة عند خندق القلعة ولم يُعرف مجراها."}
],
comparison=[
  {"id":"O30","en":"Outer boulevard","ar":"الجادة الخارجية","year":1930,"path":[[499.9,448.04]]},
  {"id":"K30","en":"Inner crossing","ar":"التقاطع الداخلي","year":1930,"path":[[542.86,442.67]]},
  {"id":"J30","en":"Next junction east","ar":"التقاطع التالي شرقاً","year":1930,"path":[[555.39,440.88]]},
  {"id":"S30","en":"Masdūd approach, east branch","ar":"طريق الباب المسدود، الفرع الشرقي","year":1930,"path":[[585.82,587.66]]},
  {"id":"SW30","en":"Masdūd approach, west branch","ar":"طريق الباب المسدود، الفرع الغربي","year":1930,"path":[[578.66,591.24]]},
  {"id":"KS30","en":"Inner street towards al-Masdūd","ar":"الشارع الداخلي نحو الباب المسدود","year":1930,"path":[[542.86,442.67],[544.65,449.83],[544.65,467.73],[548.23,485.63],[550.02,507.11],[551.81,516.06],[555.39,526.8],[558.97,535.75],[560.76,544.7],[564.34,553.65],[569.71,562.6],[582.24,580.5],[585.82,587.66]]},
  {"id":"R1","en":"Road junction R1","ar":"تقاطع الطرق R1","year":1934,"path":[[664.58,308.42]]},
  {"id":"R2","en":"Road junction R2","ar":"تقاطع الطرق R2","year":1934,"path":[[505.27,446.25]]},
  {"id":"R3","en":"Road junction R3","ar":"تقاطع الطرق R3","year":1934,"path":[[544.65,578.71]]},
  {"id":"R4","en":"Road junction R4","ar":"تقاطع الطرق R4","year":1934,"path":[[618.04,609.14]]},
  {"id":"R5","en":"Road junction R5","ar":"تقاطع الطرق R5","year":1934,"path":[[743.34,618.09]]},
  {"id":"R6","en":"Road junction R6","ar":"تقاطع الطرق R6","year":1934,"path":[[1008.26,582.29]]},
  {"id":"R7","en":"Road junction R7","ar":"تقاطع الطرق R7","year":1934,"path":[[1036.9,353.17]]},
  {"id":"L1","en":"Road R1 → R2","ar":"طريق R1 → R2","year":1934,"path":[[664.58,308.42],[643.1,308.42],[589.4,328.11],[499.9,372.86],[505.27,446.25]]},
  {"id":"L2","en":"Road R2 → R3","ar":"طريق R2 → R3","year":1934,"path":[[505.27,446.25],[519.59,499.95],[544.65,578.71]]},
  {"id":"L3","en":"Road R3 → R4","ar":"طريق R3 → R4","year":1934,"path":[[544.65,578.71],[562.55,576.92],[584.03,573.34],[618.04,609.14]]},
  {"id":"L4","en":"Road R4 → R5","ar":"طريق R4 → R5","year":1934,"path":[[618.04,609.14],[655.63,596.61],[684.27,596.61],[709.33,600.19],[743.34,618.09]]},
  {"id":"L5","en":"Road R5 → R6","ar":"طريق R5 → R6","year":1934,"path":[[743.34,618.09],[798.83,634.2],[845.37,634.2],[845.37,591.24],[881.17,591.24],[927.71,591.24],[1008.26,582.29]]},
  {"id":"L6","en":"Road R6 → R7","ar":"طريق R6 → R7","year":1934,"path":[[1008.26,582.29],[1015.42,550.07],[1027.95,508.9],[1045.85,453.41],[1047.64,410.45],[1036.9,353.17]]},
  {"id":"L7","en":"Road R7 → R1","ar":"طريق R7 → R1","year":1934,"path":[[1036.9,353.17],[1001.1,326.32],[970.67,320.95],[929.5,320.95],[877.59,337.06],[848.95,344.22],[807.78,347.8],[759.45,335.27],[729.02,324.53],[695.01,317.37],[664.58,315.58],[664.58,308.42]]},
  {"id":"L4S","en":"Alternative road R4 → R5 · S","ar":"طريق بديل R4 → R5 · S","year":1934,"path":[[618.04,609.14],[619.83,627.04],[619.83,648.52],[625.2,671.79],[635.94,689.69],[650.26,702.22],[669.95,707.59],[691.43,709.38],[709.33,704.01],[725.44,693.27],[736.18,677.16],[743.34,653.89],[743.34,635.99],[743.34,618.09]],"alt":true},
  {"id":"L5A","en":"Alternative road R5 → R6 · A","ar":"طريق بديل R5 → R6 · A","year":1934,"path":[[743.34,618.09],[798.83,634.2],[845.37,634.2],[913.39,627.04],[997.52,621.67],[999.31,585.87],[1008.26,582.29]],"alt":true},
  {"id":"L5B","en":"Alternative road R5 → R6 · B","ar":"طريق بديل R5 → R6 · B","year":1934,"path":[[743.34,618.09],[798.83,634.2],[845.37,634.2],[848.95,661.05],[908.02,661.05],[972.46,652.1],[1020.79,646.73],[1020.79,605.56],[1015.42,591.24],[1008.26,582.29]],"alt":true},
  {"id":"L5C","en":"Alternative road R5 → R6 · C","ar":"طريق بديل R5 → R6 · C","year":1934,"path":[[743.34,618.09],[737.97,662.84],[797.04,662.84],[848.95,661.05],[908.02,661.05],[972.46,652.1],[1020.79,646.73],[1020.79,605.56],[1015.42,591.24],[1008.26,582.29]],"alt":true}
],
groups={"R01":{"en":"Ghufayla to Ṣalība","ar":"الغفيلة وصليبة العصياتي","note":"The later itinerary goes east past Shaykh Kāmil and ʿUmar al-Muballaṭ. The crossing and the turn towards the bath remain uncertain.","noteAr":"يمرّ الطريق المتأخر شرقاً بالشيخ كامل وعمر المبلّط. لم يتحدّد موضع التقاطع ولا المنعطف نحو الحمّام."},"R02":{"en":"Warsha, St Elian and Tadmur","ar":"الورشة ومار ليان وباب تدمر","note":"The 1992 account describes a fork near Shaykh Qāsim. The curve on the 1945 plan has no clear counterpart in Constantin’s walk. The monastery gate remains unlocated.","noteAr":"يرد في وصف سنة ١٩٩٢ تفرّع قرب الشيخ قاسم. لا نجد في رواية قسطنطين ما يطابق منعطف مخطط ١٩٤٥، ولم يتحدّد موضع باب الدير."},"R03":{"en":"Towards al-Shurafāʾ","ar":"نحو الشرفا","note":"Walking east, the shop should be on the right, with a street between mosque and wall. The diagonal is a later alternative.","noteAr":"يكون الدكّان عن يمين المتّجه شرقاً، ويفصل شارع بين الجامع والسور. والمسار المائل احتمال مستمدّ من المخطط المتأخر."},"R04":{"en":"Drayb and al-Abrār","ar":"باب الدريب وتحت المئذنتين","note":"Compare the three openings by the oven in §627. The two lanes in §§599–600 run south. The position of each doorway remains uncertain.","noteAr":"قارن المداخل الثلاثة قرب الفرن في الفقرة ٦٢٧. يمتدّ الزقاقان في الفقرتين ٥٩٩ و٦٠٠ جنوباً، ولا نعرف موضع كلّ باب بدقّة."},"R05":{"en":"Shamsī Pasha and the judge","ar":"شمسي باشا وحوش القاضي","note":"The two left turns are relative to the road into town. The second enclosure should lie just north of the first and open west. The judge’s gate remains unlocated.","noteAr":"يصف المنعطفين يساراً من جهة الداخل إلى المدينة. يُفترض أن يكون الحوش الثاني شمال الأول بقليل وبابه غرباً. ولم يتحدّد موضع باب القاضي."},"R06":{"en":"Jamāl al-Dīn and al-Musaddī","ar":"جمال الدين والمسدي","note":"Constantin places the lodge east of Jamāl al-Dīn beside the bath (§426). Lettering on the later plan obscures part of the bend.","noteAr":"يضع قسطنطين الزاوية شرقي جمال الدين بجانب الحمّام في الفقرة ٤٢٦. تحجب الكتابة على المخطط المتأخر جزءاً من المنعطف."},"R07":{"en":"Forty Martyrs and al-Sirāj","ar":"الأربعون وقصر الشيخ والورشة","note":"Al-Faḍāʾil faces the lane to the Forty Martyrs (§424). The northern and middle turns are possible approaches. The exact entrances remain open to question.","noteAr":"يقابل جامع الفضائل الزقاق المؤدّي إلى كنيسة الأربعين في الفقرة ٤٢٤. المنعطفان الشمالي والأوسط احتمالان للوصول إليها ولم تثبت مواضع المداخل."},"R08":{"en":"Raʾs al-Muqayṣila to Ghufayla","ar":"رأس المقيصلة والغفيلة","note":"One street approaches the fork from the market. The southeastern branch leads towards the wider crossing. The plan is unclear at the fork.","noteAr":"يصل أحد الشوارع من السوق إلى المفترق، ويمتدّ الفرع الجنوبي الشرقي نحو التقاطع الأوسع. لا تتّضح تفاصيل المفترق على المخطط."},"R09":{"en":"Junayna and the naqīb’s street","ar":"الجنينة وشارع دار النقيب","note":"The silk shop stood west of the house. The comparison tests an eastward walk near the palace. It leaves the route to Bāb Tadmur unresolved.","noteAr":"كان دكّان الحرير غربي الدار. يختبر الرسم مساراً شرقاً قرب القصر ويبقى الطريق إلى باب تدمر غير محسوم."},"R10":{"en":"Markets and Bāb al-Sūq","ar":"الأسواق وباب السوق","note":"Three rows of shops meet a cross street on the 1945 plan. Constantin names saddlers, goldsmiths and tailors without specifying their order from west to east.","noteAr":"تلتقي ثلاثة صفوف بشارع عرضي على مخطط ١٩٤٥. يذكر قسطنطين السرّاجين والصاغة والخيّاطين من دون تحديد ترتيبهم من الغرب إلى الشرق."},"R11":{"en":"Sibāʿ to the Great Mosque","ar":"باب السباع وأبو لبادة والجامع الكبير","note":"A later route passes Abū Lubāda on the way north to the Great Mosque. The turn by the market and the approach from Bāb al-Sibāʿ remain uncertain.","noteAr":"يمرّ طريق متأخر بأبي لبادة شمالاً نحو الجامع الكبير. يظلّ المنعطف عند السوق والطريق من باب السباع غير مؤكّدين."},"R12":{"en":"Turkmān to Ghufayla","ar":"باب التركمان والنخلة والغفيلة","note":"The later road passes al-Nakhla and Ghufayla to the east. Its crossing with the Sibāʿ road helps test the order of the approaches.","noteAr":"يمرّ الطريق المتأخر بالنخلة والغفيلة شرقاً. يتيح تقاطعه مع طريق باب السباع اختبار ترتيب الطرق المؤدّية إلى الحيّ."},"R13":{"en":"Hūd, the west and al-Dabbāgha","ar":"باب هود والدباغة ودور الأتاسي","note":"Two possible walks west connect the market street in §431 with the fountain road in §439. The road by al-Zāwiya and the approach along the ditch are distinct possibilities.","noteAr":"يقترح الرسم مسارين غرباً من شارع السوق في الفقرة ٤٣١ إلى طريق السبيل في الفقرة ٤٣٩، أحدهما قرب الزاوية والآخر بمحاذاة الخندق."},"R14":{"en":"Citadel, Sibāʿ and Shaykh Saʿd","ar":"القلعة وباب السباع والشيخ سعد","note":"One account follows the lane east along the wall. Another reaches Shaykh Saʿd. The three parallel roads are separate comparisons. The wall line remains unknown.","noteAr":"يتبع أحد الوصفين الزقاق شرقاً بمحاذاة السور ويصل الآخر إلى الشيخ سعد. نقارن بكلّ طريق من الطرق الثلاثة المتوازية على حدة. لم يُحدّد خطّ السور."},"R15":{"en":"Outer roads, Takiyya and water","ar":"الطرق الخارجية والتكية والمياه","note":"Compare the approaches to the Takiyya, the northern road towards Khālid and the western caravan road. The course of the old water channels remains unknown.","noteAr":"قارن طرق التكية والطريق الشمالي نحو مقام خالد وطريق القوافل الغربي. لا يزال مسار قنوات المياه القديمة مجهولاً."},"R16":{"en":"Warsha · western street and eastern quarter","ar":"شارع الورشة وحارة الورشة","note":"The two western streets meet before the Syriac church. The evidence leaves open which crossing corresponds to the four streets in §405.","noteAr":"يلتقي الشارعان الغربيان قبل كنيسة السريان. ولا يمكن الجزم بأيّ تقاطع تشير إليه الشوارع الأربعة المذكورة في الفقرة ٤٠٥."}};

const byId=rows=>new Map(rows.map(x=>[x.id,x]));
const sites=byId(markers),legs=byId(segments),samples=byId(comparison);
const paths=segments.filter(x=>x.path),missing=segments.filter(x=>!x.path);
const atPlace=new Map(),indexSites=new Map(),members=new Map();
for(const m of markers){
 const id=m.p.join();
 if(!atPlace.has(id))atPlace.set(id,[]);
 atPlace.get(id).push(m);
 for(const k of m.refs){
  if(!indexSites.has(k))indexSites.set(k,[]);
  indexSites.get(k).push(m);
 }
}
for(const k of Object.keys(groups))members.set(k,segments.filter(f=>f.routes.includes(k)));
const piles=[...atPlace.values()];
const refUnion=items=>[...new Set(items.flatMap(q=>q.refs))];
const lineKinds=['probable','trial','gap'];
const tones={marker:'#713755',probable:'#145fae',trial:'#ba500b',gap:'#646b77',y1930:'#814799',y1934:'#087b73',y1945:'#27756a'};
const name=k=>({
 marker:t("Manuscript links","شواهد المخطوط"),probable:t("Probable","مرجّح"),trial:t("Hypothesis","افتراضي"),gap:t("Historical gap","فجوة تاريخية"),unplaced:t("Unplaced","غير محدّد"),
 y1930:t("1930 · Aerial photograph","١٩٣٠ · صورة جوية"),y1934:t("1934 · Road map","١٩٣٤ · خريطة الطرق"),y1945:t("1945 · Street plan","١٩٤٥ · مخطط الشوارع")
})[k];
const sources={
 1930:"https://commons.wikimedia.org/wiki/File:Ifpo_21543-21545_Syrie,_gouvernorat_de_Homs,_Homs,_vue_a%C3%A9rienne_verticale.png",
 1934:"https://commons.wikimedia.org/wiki/File:French_Service_g%C3%A9ographique_de_l%27arm%C3%A9e,_Homs_(FL147448669_4083900).jpg",
 1945:"https://catalogue.bnf.fr/ark:/12148/cb445889150"
};
const external=(year,label)=>`<a href="${sources[year]}" target="_blank" rel="noopener">${label}</a>`;
const context=y=>({
 1930:t("Five junctions and a street by Bāb Hūd and al-Masdūd. The aerial view was aligned approximately with the later plan.","خمسة تقاطعات وشارع قرب باب هود والباب المسدود. طوبقت الصورة الجوية تقريباً مع المخطط المتأخّر."),
 1934:t("Seven junctions, the roads between them and four alternatives. The roads cannot establish the course of the old wall.","سبعة تقاطعات والطرق بينها وأربعة مسارات بديلة. لا تثبت هذه الطرق مسار السور القديم."),
 1945:t("The 142 selected street sections appear in one colour. Switch to the reconstruction to compare their historical interpretations.","تظهر مقاطع الطرق المختارة وعددها ١٤٢ بلون واحد. اختر إعادة التصوّر لمقارنة احتمالاتها التاريخية.")
})[y];
const nuance=k=>({
 probable:t("The description and later street pattern agree relatively well here. The exact course in 1862–63 remains uncertain.","ينسجم الوصف مع شبكة الطرق المتأخرة بدرجة جيّدة هنا، ولا يزال المسار الدقيق سنة ١٨٦٢–١٨٦٣ غير مؤكّد."),
 trial:t("One possible fit to a street on the 1945 plan. The manuscript does not fix this line.","اقتراح لمطابقة الوصف مع شارع في مخطط ١٩٤٥. لا يعيّن المخطوط هذا المسار بدقّة."),
 gap:t("The 1945 plan allows a connection here. The text leaves a break in the itinerary, so continuity in 1862–63 is unproven.","يمكن وصل الطريق هنا على مخطط ١٩٤٥. تنقطع الشواهد النصية في هذا الموضع، فلم يثبت اتّصال الطريق سنة ١٨٦٢–١٨٦٣.")
})[k];
const keys=()=>`<details id="mapMethod"><summary>${t("How to read the map and its sources","دليل الخريطة ومصادرها")}</summary><div class="sourcesText">
 <p>${t("The numbers count distinct relations in Cambridge Add. 338. We can associate 112 of the 626 relations with 27 named places. The remaining 514 stay in the register. A relation may occur at two places. Each marker counts it once.","تدلّ الأرقام على عدد العلاقات المستخرجة من مخطوط كمبردج الإضافي ٣٣٨. أمكن ربط ١١٢ علاقة من أصل ٦٢٦ بمواضع مسمّاة عددها ٢٧. تبقى ٥١٤ علاقة في السجل. وقد ترتبط العلاقة بموضعين فتُحسب مرّة واحدة عند كلّ علامة.")}</p>
 <p>${t("The labels give approximate areas. A plus sign marks places grouped together. Zoom in to separate clusters. Five pairs of nearby places still share a marker at every scale. Names and counts index the text. A gate marker cannot locate the original opening or define parcel boundaries.","تدلّ الأسماء على مناطق تقريبية. تشير علامة (+) إلى اجتماع عدّة مواضع تحت رقم واحد. كبّر الخريطة للفصل بينها. وفي خمس حالات يبقى موضعان متقاربان تحت رقم واحد مهما كبّرت الخريطة. تربط الأسماء والأعداد الخريطة بالنصّ، ولا تعيّن علامة الباب موضع فتحته الأصلية أو حدود العقارات.")}</p>
 <p>${t("The 16 route groups share some sections. Blue indicates 17 probable matches. Orange marks 114 proposals. Grey shows 11 gaps in the historical evidence. Small dots indicate where sections meet in the drawing. Fourteen further connections lack a defensible course and are listed separately.","تتشارك كلّ المجموعات (١٦) بعض المقاطع. يبيّن الأزرق ١٧ مقطعاً مرجّحاً والبرتقالي ١١٤ مقطعاً افتراضياً والرمادي ١١ فجوة في الشواهد التاريخية. تبيّن النقاط الصغيرة التقاء المقاطع في الرسم. ونورد على حدة ١٤ وصلة لم يمكن تحديد مسارها.")}</p>
 <p>${t("North is up. The scale refers only to the simplified later street comparisons. Use the gate circuit for Constantin’s measurements. No cadastral boundaries or original map images are included.","الشمال إلى أعلى. مقياس الرسم خاصّ بالطرق المتأخرة المبسّطة. راجع دورة الأبواب لقياسات قسطنطين. لا تتضمّن الخريطة حدود العقارات ولا صور الخرائط الأصلية.")}</p>
 <p>${external(1930,name("y1930"))} · <bdi dir="ltr">Armée du Levant, 10 July 1930. Ifpo / ALIPH, 21543–21545, Licence Ouverte 1.0.</bdi> ${t("Junctions and a street interpreted using the 1945 grid.","استُخدمت شبكة مخطط ١٩٤٥ في قراءة التقاطعات والشارع.")}</p>
 <p>${external(1934,name("y1934"))} · <bdi dir="ltr">Service géographique de l’Armée, Homs, 1:50,000. Eran Laor Collection, National Library of Israel, FL147448669.</bdi></p>
 <p>${external(1945,name("y1945"))} · <bdi dir="ltr">Service géographique des FFL, Homs, May 1945. Bibliothèque de l’Institut français du Proche-Orient, PO-1-19, BnF / Gallica bpt6k12905478.</bdi></p>
 <p>${t("Habib Ibrahim, Goethe University Frankfurt. This web supplement adds the route comparisons to the manuscript atlas. The archived edition preserves the manuscript evidence and diagrams.","حبيب إبراهيم، جامعة غوته بفرانكفورت. يضيف هذا الملحق الإلكتروني مقارنة الطرق إلى أطلس المخطوطات. تحفظ النسخة المؤرشفة الشواهد النصية والرسوم.")} <a href="https://doi.org/10.5281/zenodo.25385651">Zenodo · 0.9.1</a></p>
 </div></details>`;
const get=id=>document.getElementById(id);
const local=(path,label,extra='')=>`<button type="button" data-map="${esc(path)}" ${extra}>${esc(label)}</button>`;
const sample=(kind,label=name(kind))=>`<span class="sample"><i aria-hidden="true" class="${kind}"></i>${esc(label)}</span>`;
const option=(id,label)=>`<option value="${id}">${esc(label)}</option>`;
const arabicNumber=n=>String(n).replace(/[0-9]/g,x=>"٠١٢٣٤٥٦٧٨٩"[x]);
function relationCount(n,distinct=false){
 if(n===1)return "علاقة واحدة";
 if(n===2)return distinct?"علاقتان مختلفتان":"علاقتان";
 return arabicNumber(n)+(n<11?" علاقات":" علاقة")+(distinct?" مختلفة":"");
}
const mainTitle=()=>t("Interactive Map","الخريطة التفاعلية");
const all=()=>t('All 16 route groups','كلّ المجموعات (١٦)');
const fitLabel=()=>t("Reset view","إعادة ضبط العرض");
function layout(){
 return `<section id="geo" aria-labelledby="mapHead">
 <div class="mapTop"><div class="mapIntro"><h1 id="mapHead">${mainTitle()}</h1>
 <p>${t("Select a number for the manuscript evidence or a line for its proposed route.","اختر رقماً لقراءة الشواهد في المخطوط أو خطّاً لاستكشاف مسار الطريق.")}</p></div>
 <div class="selectors">
 <label>${t("Route or place","الطريق أو الموضع")}<select id="mapFind">${option('map',all())}
 <optgroup label="${t("Route groups","مجموعات الطرق")}">${Object.entries(groups).map(([id,v])=>option("route/"+id,id+" · "+title(v))).join('')}</optgroup>
 <optgroup label="${t("Places","المواضع")}">${markers.map(m=>option('place/'+m.id,title(m))).join('')}</optgroup>
 </select></label>
 <label>${t("Compare sources","مقارنة المصادر")}<select id="mapEra">${option('',t("Reconstruction","إعادة التصوّر"))}${[1930,1934,1945].map(y=>option(y,name('y'+y))).join('')}</select></label>
 </div></div>
 <div class="mapFrame"><div id="mapLegend" role="group" aria-label="${t('Visible layers','الطبقات الظاهرة')}"></div>
 <div class="stage" id="mapStage"><div class="mapWindow" id="mapWindow">
 <div class="mapNav" role="group" aria-label="${t("Map controls","أدوات الخريطة")}">
 ${local('+','+',`aria-label="${t('Zoom in','تكبير')}"`)}${local('-','−',`aria-label="${t('Zoom out','تصغير')}"`)}${local('fit',t("Reset","ضبط"),`title="${fitLabel()}" aria-label="${fitLabel()}"`)}
 </div>
 <span class="onlyReader" id="mapHint">${t("Use the arrow keys to pan and plus or minus to zoom. Home resets the view. Choose a place or a route above for a list of passages.","استخدم الأسهم للتحريك وزرّي الجمع والطرح للتكبير والتصغير. يعيد مفتاح البداية ضبط العرض. اختر موضعاً أو طريقاً لعرض الشواهد.")}</span>
 <svg id="mapArt" xmlns="http://www.w3.org/2000/svg" role="group" aria-label="${t('Homs, approximate sites and routes','حمص، مواضع وطرق تقريبية')}" aria-describedby="mapHint" tabindex="0"></svg>
 <div aria-hidden="true" class="compass">${t('N','ش')}<svg viewBox="0 0 20 32"><path fill="#183d37" d="M10 1 19 30 10 23 1 30Z"/><path fill="#fbfaf5" d="M10 5 17 27 10 21Z"/></svg></div>
 <div id="mapScale"></div><div id="mapMessage" aria-live="polite"></div></div>
 <aside id="mapInfo" role="region" aria-label="${t("Selected evidence","الشواهد المختارة")}" tabindex="-1" hidden></aside></div>
 <div class="footline"><span id="mapCredit"></span>
 ${local('map/unplaced',t("14 unplaced connections","١٤ وصلة غير محدّدة"),'class="mapLink"')}</div>
 </div>
 ${keys()}
 </section>`;
}

const infoKinds=['place','line','item','unplaced'];
let root=null,svg,info,frame,observer,repaint=0;
let state,shown,view,held=null,lastMap='',prevRecord='',returnState=null;
let width=0,height=0,compact=false;
const idle=()=>({year:0,group:'',kind:'',id:'',peers:[]});
function parse(hash){
 const parts=hash.split('/'),o=idle();
 if(parts.shift()!=='map')return o;
 if(['1930','1934','1945'].includes(parts[0]))o.year=Number(parts.shift());
 if(parts[0]==='route' && members.has(parts[1])){
  parts.shift();o.group=parts.shift();
 }
 const [kind,id]=parts;
 if(kind==='place' && sites.has(id)){
  o.kind=kind;o.id=id;o.peers=atPlace.get(sites.get(id).p.join()).map(m=>m.id);
 }else if(kind==='line' && legs.get(id)?.path){
  o.kind=kind;o.id=id;
  if(o.group&&!legs.get(id).routes.includes(o.group))o.group='';
 }else if(kind==='item' && samples.has(id)){
  o.kind=kind;o.id=id;o.year=samples.get(id).year;o.group='';
 }else if(kind==='unplaced'){
  o.kind=kind;o.id=legs.get(id)?.kind==='unplaced'?id:'';
 }
 return o;
}
function prefix(o=state){return 'map'+(o.year?'/'+o.year:'')+(o.group?'/route/'+o.group:'')}
function address(){return prefix()+(state.kind?'/'+state.kind+(state.id?'/'+state.id:''):'')}
function labelGroup(k){return k+' · '+title(groups[k])}
const kindFor=f=>state.year===1945?'y1945':f.kind;
const activePaths=()=>state.group?members.get(state.group).filter(f=>f.path):paths;
const visibleSamples=()=>comparison.filter(f=>f.year===state.year);
function legend(){
 const kinds=state.year===1945?['marker']:['marker',...lineKinds];
 get('mapLegend').innerHTML=kinds.map(k=>`<button type="button" class="key" aria-pressed="${shown[k]}" data-layer="${k}"><i aria-hidden="true" class="${k}"></i>${name(k)}</button>`).join('')+
 (state.year?sample('y'+state.year):'')+`<span class="laterNote">${state.year?context(state.year):''}</span>`;
 get('mapCredit').innerHTML=(state.year===1945?
  t("Approximate locations · Street sections from the","مواضع تقريبية · مقاطع من"):
  t("Approximate locations · Routes compared with the","مواضع تقريبية · مقارنة الطرق مع"))+' '+external(1945,t("1945 plan","مخطط ١٩٤٥"))+
  ([1930,1934].includes(state.year)?' · '+external(state.year,name('y'+state.year)):'');
 get('mapFind').value=state.group?'route/'+state.group:state.kind==='place'?'place/'+state.id:'map';
 get('mapEra').value=state.year||'';
}
function citations(ids){
 return `<h3>${t("Manuscript relations","علاقات المخطوط")} · <bdi>${ids.length}</bdi></h3><div class="stack">${ids.map(k=>{
 const r=R[k];return `<button class="evidence" data-go="C-${k}">
 <span class="citation" dir="ltr"><b>C-${k}</b><span>§${esc(r.sec)} · p. ${esc(r.page)} · ${r.basis==='direct'?t("direct","مباشر"):t("context","سياق")}</span></span>
 <span class="arb" dir="rtl" lang="ar">${esc(r.a)} · ${esc(r.b)}</span></button>`;
 }).join('')}</div>`;
}
function lineList(fs){
 return `<div class="stack">${fs.map(f=>`<button data-map="${prefix()}/${f.path?'line':'unplaced'}/${f.id}" class="leg">
 ${sample(f.path?kindFor(f):'unplaced','')}<span>${esc(title(f))}<span class="onlyReader"> · ${name(f.path?kindFor(f):'unplaced')}</span></span></button>`).join('')}</div>`;
}
function routeBtns(keys){
 return `<div class="other">${keys.map(k=>local('map/route/'+k,labelGroup(k))).join('')}</div>`;
}
function panel(){
 const {group,kind,id,year,peers}=state;
 const m=sites.get(id),f=legs.get(id);
 let tag='',txt='';
 const closed=!group&&!kind;
 info.hidden=closed;get('mapStage').classList.toggle('withInfo',!closed);
 if(closed){info.innerHTML='';return}
 if(kind==='place'){
  const all=peers.map(k=>sites.get(k)),many=all.length>1;
  tag=sample('marker',t("Place index","فهرس المواضع"));
  const count=refUnion(all).length;
  txt=`<h2>${esc(title(m))}</h2><div class="alternate" dir="${ar?'ltr':'rtl'}" lang="${ar?'en':'ar'}">${esc(ar?m.en:m.ar)}</div>`;
  if(many)txt+=`<div class="note">${t(`The marker groups ${all.length} nearby places and ${count} distinct relations. Choose a place below.`,`تجمع هذه العلامة ${all.length===2?"موضعين متقاربين":arabicNumber(all.length)+" مواضع متقاربة"}. وفيها ${relationCount(count,true)}. اختر موضعاً لقراءة شواهده.`)}
    <div class="other">${all.map(o=>local(prefix()+'/place/'+o.id,title(o)+' · '+o.refs.length,`data-peer="true" aria-pressed="${o.id===id}"`)).join('')}</div></div>`;
  txt+=`<p class="tiny">${t("Approximate reference for reading the text. The original site is uncertain.","علامة تقريبية لقراءة النصّ. لم يثبت الموضع الأصلي بدقّة.")}</p>`;
  const gi=G.findIndex(g=>g.id===id),diags=D.places.map((p,i)=>p.gate===id||p.edges.some(e=>e.ids.some(k=>m.refs.includes(k)))?btn('l'+i,title(p)):'').join('');
  if(gi!==-1||diags)txt+=`<div class="other">${gi===-1?'':btn('g'+gi,t("Gate circuit","دورة الأبواب"))}${diags}</div>`;
  txt+=citations(m.refs);
 }else if(kind==='line'||(kind==='unplaced'&&id)){
  tag=sample(!f.path?'unplaced':kindFor(f));
  txt=`<h2>${esc(title(f))}</h2><p class="note">${f.path?nuance(f.kind):esc(ar?f.noteAr:f.note)}</p>`;
  if(f.path)txt+=`<div class="tiny">${t("Street comparison","مقارنة الطريق")} · ${external(1945,t("May 1945 plan","مخطط أيار ١٩٤٥"))}${year===1945?' · '+name(f.kind):''}</div>`;
  else txt+=local('map/unplaced',t("All unplaced connections","كلّ الوصلات غير المحدّدة"),'class="mapLink"');
  txt+=routeBtns(f.routes)+citations(f.refs);
 }else if(kind==='unplaced'){
  tag=sample('unplaced');
  txt=`<h2>${t('14 unplaced connections','١٤ وصلة غير محدّدة')}</h2><p>${t("The accounts describe these connections, but we cannot place them securely enough to draw them. Choose a name to see why.","تصف النصوص هذه الصلات، ولم تتوافر شواهد كافية لرسم مساراتها. اختر اسماً للاطّلاع على السبب.")}</p>${lineList(missing)}`;
 }else if(kind==='item'){
  const item=samples.get(id);
  tag=sample('y'+year);
  txt=`<h2>${esc(title(item))}</h2><p>${context(year)}</p>
  <p class="note">${t("This observation comes from a later source. It cannot establish the same feature in 1862–63.","مصدر هذه الملاحظة متأخّر. لا تكفي لإثبات معلم مماثل عام ١٨٦٢–١٨٦٣.")}</p>
  ${external(year,t('Source and credits','المصدر ونسبته'))}
  <h3>${t("Other observations","ملاحظات أخرى")}</h3>
  <div class="stack">${visibleSamples().filter(x=>x!==item).map(x=>local('map/'+year+'/item/'+x.id,title(x),'class="leg"')).join('')}</div>`;
 }else if(group){
  const g=groups[group],fs=members.get(group),drawn=fs.filter(f=>f.path),others=fs.filter(f=>!f.path);
  tag=`<bdi class="chip">${group}</bdi>`;
  txt=`<h2>${esc(title(g))}</h2><p>${esc(ar?g.noteAr:g.note)}</p>
  <p class="tiny">${t('Distinct manuscript relations','علاقات مختلفة في المخطوط')} · ${refUnion(fs).length}</p>
  <h3>${t('Mapped sections','المقاطع المرسومة')} · ${drawn.length}</h3>${lineList(drawn)}
  ${others.length?`<h3>${name('unplaced')} · ${others.length}</h3>${lineList(others)}`:''}`;
 }
 info.innerHTML=`<div class="detailTop">${tag}${local("close","×",`aria-label="${t('Close details','إغلاق التفاصيل')}"`)}</div>${txt}`;
 info.scrollTop=0;
}


// The relative grid and label positions are independent of any online basemap.
const clamp=(n,lo,hi)=>Math.min(hi,Math.max(lo,n));
const fixed=n=>Math.round(n*10)/10;
const pt=([x,y])=>[fixed((x-view.x)*view.z+width/2),fixed((y-view.y)*view.z+height/2)];
const inside=([x,y],pad=0)=>x>=-pad&&x<=width+pad&&y>=-pad&&y<=height+pad;
const extent=(pts,pad=0)=>{
 const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),x1=Math.min(...xs),x2=Math.max(...xs),y1=Math.min(...ys),y2=Math.max(...ys);
 return {x:(x1+x2)/2,y:(y1+y2)/2,z:Math.min((width-2*pad)/Math.max(x2-x1,1),(height-2*pad)/Math.max(y2-y1,1))};
};
const whole=[[288,109],[1115,691]];
const limits=()=>[Math.max(.09,Math.min((width-48)/835,(height-60)/600)*.48),19];
function keep(){
 const [low,high]=limits();view.z=clamp(view.z,low,high);
 view.x=clamp(view.x,276,1121);view.y=clamp(view.y,98,700);
}
function measure(){
 width=frame.clientWidth;height=frame.clientHeight;
 compact=width<620;svg.classList.toggle("compact",compact);svg.setAttribute('viewBox','0 0 '+width+' '+height);
}
function fit(){
 let points=whole,margin=compact?33:39,max=8;
 if(state.group){points=activePaths().flatMap(f=>f.path);margin=compact?44:62}
 else if(state.year===1930||state.year===1934){points=visibleSamples().flatMap(f=>f.path);margin=compact?52:70}
 else if(state.year===1945){points=paths.flatMap(f=>f.path).concat(markers.map(m=>m.p));margin=compact?43:53}
 if(!points.length)points=whole;
 view=extent(points,Math.min(Math.min(width,height)*.21,margin));
 view.z=Math.min(view.z,max);keep();
}
function locate(){
 fit();
 if(state.kind==='place'){
  const [x,y]=sites.get(state.id).p;
  view.x=x;view.y=y;view.z=Math.max(Math.min(width,height)/250,view.z);
 }else if(state.kind==='line'||state.kind==='item'){
  const f=(state.kind==='item'?samples:legs).get(state.id);
  const pts=f.path;
  view=extent(pts,Math.min(65,Math.min(width,height)*.18));
  view.z=Math.min(view.z,Math.min(width,height)/(pts.length===1?150:120));
 }
 keep();
}
const edgesByNode=new Map();
for(const f of paths)for(const p of [f.path[0],f.path.at(-1)]){
 const k=p.join();if(!edgesByNode.has(k))edgesByNode.set(k,{p,links:[]});edgesByNode.get(k).links.push(f);
}
function scaleBar(){
 const px=71.6*view.z,choices=[10,20,25,50,100,200,500,1000,2000];
 const metres=choices.filter(s=>s*px/200<Math.min(136,width*.32)).at(-1)||10;
 const len=metres*px/200;
 get('mapScale').innerHTML=`≈ ${metres} ${t("m","م")}<span style="width:${len}px"></span>`;
 const unit=px<39?px*2:px>225?px/4:px>134?px/2:px;
 const [x,y]=pt([305,108]);
 return `<defs><pattern id="localGrid" patternUnits="userSpaceOnUse" width="${unit}" height="${unit}" x="${x%unit}" y="${y%unit}">
 <path d="M0 ${unit}V0H${unit}" stroke="#d8dbd2" fill="none" stroke-width="1.25"/></pattern></defs>
 <rect x="0" y="0" width="100%" height="100%" fill="url(#localGrid)"/>`;
}
function layerTap(id,label,title,body,focus){
 return `<g data-pick="${id}" role="button" aria-label="${esc(label)}" tabindex="${focus?0:-1}"><title>${esc(title)}</title>${body}</g>`;
}
function road(f,isComparison=false){
 const path=f.path.map(pt);
 if(path.every(a=>a[0]<-20)||path.every(a=>a[0]>width+20)||path.every(a=>a[1]<-20)||path.every(a=>a[1]>height+20))return '';
 const kind=isComparison?'y'+f.year:kindFor(f),chosen=state.id===f.id&&state.kind===(isComparison?'item':'line');
 const dots=path.map(p=>p.join(',')).join(' ');
 if(!isComparison&&state.group&&!f.routes.includes(state.group)){
  return `<polyline points="${dots}" stroke="#b1bab1" stroke-width="1.4" opacity=".54" fill="none" pointer-events="none"/>`;
 }
 if(!isComparison&&state.year!==1945&&!shown[kind])return '';
 const w=(chosen?5.7:isComparison?3.9:state.group?4.7:compact?2.7:3.7);
 const dash=kind==='gap'?'1 6':kind==='trial'?(compact&&!state.group?'6 5':'10 6'):f.alt?'15 4 2 4':'none';
 const draw=`<g fill="none" stroke-linecap="round" stroke-linejoin="round">
 <polyline class="backLine" points="${dots}" stroke="${chosen?'#34243e':'#fdfbf4'}" stroke-width="${w+(chosen?5:3)}"/>
 <polyline points="${dots}" stroke="${tones[kind]}" stroke-dasharray="${dash}" stroke-width="${w}"/>
 <polyline class="routeTap" points="${dots}" stroke-width="${Math.max(compact?15:12,w+6)}"/></g>`;
 const label=title(f)+' · '+name(kind);
 return layerTap((isComparison?'item/':'line/')+f.id,label,label,draw,isComparison||chosen||!!state.group);
}
const box=(x,y,w,h)=>[x-w/2,y-h/2,x+w/2,y+h/2];
const hits=(a,b)=>a[2]+2>b[0]&&a[0]-2<b[2]&&a[3]+2>b[1]&&a[1]-2<b[3];
const allowed=(b,blockers)=>b[0]>=4&&b[1]>=4&&b[2]<=width-4&&b[3]<=height-4&&!blockers.some(p=>hits(b,p));
const labelSides={
 G1:'tblr',G2:'tlbr',G3:'tlbr',G4:'bltr',G5:'tlbr',G6:'btrl',G7:'trbl',
 Pasha:'trbl',Khalid:'tlbr',Two:'lbrt',Siraj:'btrl',Sawmaa:'tblr',Art:'tb',
 Elian:'rtbl',Anin:'rtbl',Saliba:'blrt',Wahshi:'rltb',Kab:'rtbl',Jafar:'rbtl',Naqib:'tlrb',Sad:'bltr',Fadail:'lbrt',Zawiya:'tlbr'
};
let ctx=null;
function tag(m,x,y,r,tags){
 if(!ctx)ctx=document.createElement('canvas').getContext('2d');
 const size=compact?13:state.kind||state.group||view.z<.94?14:16;
 ctx.font='600 '+size+'px Tahoma,Arial,sans-serif';
 const space=Math.max(24,Math.ceil(ctx.measureText(m.ar).width)+6);
 const dx=r+space/2+5,dy=r+size/2+8;
 const order=[...(labelSides[m.id]||'tblr')];
 const places=[],shift=Math.min(space*.34,40);
 for(const side of order){
  if(side==='l'||side==='r'){
   const left=side==='l'?-dx:dx;
   for(const off of [0,5,-5])places.push([left,off]);
  }else{
   const up=side==='t'?-1:1;
   for(const off of [0,6,-6,shift*.5,-shift*.5,shift,-shift])places.push([off,up*dy]);
   for(const off of [0,shift*.5,-shift*.5])places.push([off,up*(dy+6)]);
  }
 }
 for(const [a,b] of places){
  const area=box(x+a,y+b,space,size+5);
  if(!allowed(area,tags))continue;
  tags.push(area);
  return `<text class="mapArab" lang="ar" style="font-size:${size}px" x="${fixed(x+a)}" y="${fixed(y+b+size*.33)}">${esc(m.ar)}</text>`;
 }
 return '';
}
let pointIndex=[];
function indexLayer(tags){
 pointIndex=[];
 if(!shown.marker)return '';
 const rr=compact?12:view.z<.91?13:14,items=[];
 const keyIds=state.group?new Set(refUnion(members.get(state.group))):null;
 const ranked=piles.slice().sort((a,b)=>Number(b.some(v=>state.id===v.id))-Number(a.some(v=>state.id===v.id)));
 for(const pile of ranked){
  const m=pile.find(v=>v.id===state.id)||pile[0];
  const [x,y]=pt(m.p);
  if(!inside([x,y],rr))continue;
  if(keyIds&&!pile.some(p=>p.refs.some(ref=>keyIds.has(ref)))&&!pile.includes(sites.get(state.id)))continue;
  const group=items.find(g=>Math.hypot(g.x-x,g.y-y)<rr*2+4);
  if(group)group.pile.push(...pile);
  else items.push({x,y,pile:[...pile],m});
 }
 for(const i of items)tags.push(box(i.x,i.y,rr*2+4,rr*2+4));
 const priority=['Khalid','G1','G2','G3','G4','G5','G6','G7','Naqib','Pasha','Anin','Elian','Fadail','Siraj','Kab','Two','Saliba','Sad','Wahshi','Jafar','Sawmaa','Zawiya'];
 const rank=m=>m.id===state.id?-1:priority.includes(m.id)?priority.indexOf(m.id):99;
 for(const i of items.slice().sort((a,b)=>rank(a.m)-rank(b.m)))i.label=tag(i.m,i.x,i.y,rr,tags);
 return items.map(({x,y,pile,m,label})=>{
  const selected=state.kind==='place'&&pile.some(s=>s.id===state.id);
  const refs=refUnion(pile),amount=refs.length,id='place/'+m.id;
  const names=pile.map(title).join(' · ');
  const hover=names+' · '+t(amount+(amount===1?' manuscript relation':' manuscript relations'),relationCount(amount)+' في المخطوط');

  const value=`<g transform="translate(${x},${y})">
    <circle class="ring" r="${rr+4}" fill="none" stroke="#1b433e" stroke-width="2.4" opacity="${selected?1:0}"/>
    <circle r="${rr+3.4}" fill="transparent"/>
    <circle r="${rr}" fill="${tones.marker}" stroke="#fffefb" stroke-width="1.8"/>
    <text class="count" x="0" y="${compact?4:5}">${amount}</text>
    ${pile.length>1?`<g transform="translate(${rr*.79},-${rr*.85})"><circle r="5.8" fill="#fffdf5" stroke="#713755" stroke-width="1.2"/><path d="M-3 0H3M0 -3V3" stroke="#713755" stroke-width="1.35"/></g>`:''}
    </g>${label}`;
  pointIndex.push({id,pile:pile.map(o=>o.id)});
  return layerTap(id,hover,hover,value,true);
 }).join('');
}
function drawSamples(tags){
 let art='';
 for(const f of visibleSamples().filter(x=>x.path.length===1)){
  const [x,y]=pt(f.path[0]);
  if(!inside([x,y],14))continue;
  const c=tones['y'+f.year],chosen=state.kind==='item'&&state.id===f.id;
  const icon=f.year===1930?'<path d="M0 -8 8 0 0 8 -8 0Z"/>':'<rect x="-6.5" y="-6.5" width="13" height="13" rx="1"/>';
  let label='';
  for(const [a,b] of [[0,-19],[0,20],[26,1],[-26,1]]){
   const test=box(x+a,y+b,33,16);
   if(!allowed(test,tags))continue;
   tags.push(test);label=`<text x="${a}" y="${b+4}" class="baseLabel compMark">${f.id}</text>`;break;
  }
  art+=layerTap('item/'+f.id,title(f),title(f),`<g transform="translate(${x},${y})">
    <circle r="10.5" class="ring" stroke="#253d38" opacity="${chosen?1:0}" stroke-width="2" fill="#fff"/>
    <g fill="${c}" stroke="white" stroke-width="1.7">${icon}</g>${label}</g>`,true);
 }
 return art;
}
function paint(){
 if(!root||!width||!height)return;
 const tags=[[0,0,162,58],[width-61,0,width,67],[0,height-52,166,height]];
 let grid=scaleBar(),pathsHtml='',dots='',others='',top='';
 for(const f of paths){
  const isContext=state.group&&!f.routes.includes(state.group);
  const selected=state.kind==='line'&&f.id===state.id;
  const drawing=road(f);
  if(selected)top=drawing;
  else if(isContext)grid+=drawing;
  else pathsHtml+=drawing;
 }
 if(state.year!==1945)for(const n of edgesByNode.values()){
  if(n.links.length<2||n.links.filter(q=>shown[q.kind]&&(!state.group||q.routes.includes(state.group))).length<2)continue;
  const [x,y]=pt(n.p);
  if(inside([x,y]))dots+=`<circle cx="${x}" cy="${y}" r="${compact?2.4:3.2}" fill="#21504e" pointer-events="none"/>`;
 }
 for(const f of visibleSamples()){
  if(f.path.length>1)others+=road(f,true);
  else {const [x,y]=pt(f.path[0]);tags.push(box(x,y,18,18))}
 }
 const layer=indexLayer(tags),laterArt=drawSamples(tags);
 svg.innerHTML=grid+pathsHtml+dots+others+top+layer+laterArt;
 const allOff=!shown.marker&&lineKinds.every(k=>!shown[k])&&!state.year;
 const noContent=!svg.querySelector('[data-pick]');
 const help=get('mapMessage');
 const notice=allOff?t("Select a layer above.","اختر طبقة أعلاه."):noContent?t("Reset to return to the routes.","اضغط زر الضبط للعودة إلى الطرق."):state.group?labelGroup(state.group):'';
 if(help.textContent!==notice)help.textContent=notice;
 for(const [a,disabled] of [['+',view.z>=limits()[1]],['-',view.z<=limits()[0]]])root.querySelector('[data-map="'+a+'"]').disabled=disabled;
}
function requestPaint(){
 if(!repaint)repaint=requestAnimationFrame(()=>{repaint=0;paint()});
}
function magnify(mult,x=width/2,y=height/2){
 const old=view.z;view.z=clamp(old*mult,...limits());
 view.x+=(x-width/2)*(1/old-1/view.z);view.y+=(y-height/2)*(1/old-1/view.z);
 keep();requestPaint();
}


function recordNav(k){
 const back=lastMap&&prevRecord===k?btn(lastMap,t("Back to map","العودة إلى الخريطة"),"active"):'';
 const links=(indexSites.get(k)||[]).filter(m=>!back||!lastMap.endsWith('/place/'+m.id)).map(m=>btn('map/place/'+m.id,t("Map","الخريطة")+" · "+title(m))).join('');
 return back||links?'<div class="row no-print">'+back+links+'</div>':'';
}
const defaults=()=>({marker:true,probable:true,trial:true,gap:true});
function showTarget(){
 if(state.kind==='place')shown.marker=true;
 if(state.kind==='line')shown[legs.get(state.id).kind]=true;
}
function focusPanel(){
 const el=info.hidden?svg:info;
 el.focus({preventScroll:true});
 if(window.innerWidth<=795){
  const box=el.getBoundingClientRect();
  if(box.top<0||box.top>window.innerHeight-180)el.scrollIntoView({block:'start'});
 }
}
function change(path,peers=null,focus=true){
 const before=state;
 state=parse(path);
 if(peers&&state.kind==='place'&&peers.includes(state.id))state.peers=peers;
 if(state.group!==before.group||state.year!==before.year)shown=defaults();
 showTarget();legend();panel();measure();locate();paint();
 const hash='#'+address();
 if(location.hash!==hash)history.pushState(null,'',hash);
 if(focus)focusPanel();
}
function closeInfo(){
 if(state.kind==='unplaced'&&state.id&&!state.group)change('map/unplaced');
 else if(state.kind)change(prefix());
 else if(state.group)change(prefix({...state,group:''}));
}
function pick(key){
 const item=pointIndex.find(p=>p.id===key);
 change(prefix()+'/'+key,item?.pile);
}
function click(e){
 const b=e.target.closest('[data-map],[data-layer],[data-pick],[data-go]');
 if(!b)return;
 const {map,layer,pick:id,go,peer}=b.dataset;
 if(go){
  if(go.startsWith('C-')){prevRecord=go.slice(2);lastMap=address()}
  return;
 }
 if(layer){
  shown[layer]=!shown[layer];b.setAttribute('aria-pressed',String(shown[layer]));paint();
 }else if(id){
  if(!e.detail||performance.now()>ignoreUntil)pick(id);
 }else if(map==='+'||map==='-')magnify(map==='+'?1.38:1/1.38);
 else if(map==='fit'){fit();paint()}
 else if(map==='close')closeInfo();
 else if(map)change(map,peer?state.peers:null);
}
function choose(e){
 const el=e.target;
 if(el.id==='mapEra'){
  const year=el.value?'/'+el.value:'';
  change('map'+year,null,false);
 }else if(el.id==='mapFind'){
  const path=el.value==='map'?'':('/'+el.value);
  change('map'+(state.year?'/'+state.year:'')+path,null,!!path);
 }
}
function keysOnMap(e){
 if(e.ctrlKey||e.altKey||e.metaKey)return;
 if(e.key==='Escape'&&(state.kind||state.group)&&e.target.tagName!=='SELECT'){
  e.preventDefault();closeInfo();return;
 }
 if(!svg.contains(e.target))return;
 const target=e.target.closest('[data-pick]');
 if(target&&(e.key==='Enter'||e.key===' ')){
  e.preventDefault();pick(target.dataset.pick);return;
 }
 if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','+','=','-','_','Home'].includes(e.key))return;
 e.preventDefault();
 svg.focus({preventScroll:true});
 if(e.key==='Home'){fit();paint();return}
 if(['+','=','-','_'].includes(e.key)){magnify('+='.includes(e.key)?1.35:1/1.35);return}
 const delta=65/view.z*(e.shiftKey?2.5:1);
 view.x+=delta*((e.key==='ArrowRight')-(e.key==='ArrowLeft'));
 view.y+=delta*((e.key==='ArrowDown')-(e.key==='ArrowUp'));
 keep();requestPaint();
}

let ignoreUntil=0;
function gestures(){
 const points=new Map();
 let moved=false;
 function localXY(e){
  const r=svg.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top];
 }
 function sampleTouch(){
  const [a,b]=points.values();
  return b?[(a[0]+b[0])/2,(a[1]+b[1])/2,Math.max(1,Math.hypot(a[0]-b[0],a[1]-b[1]))]:[a[0],a[1],0];
 }
 svg.addEventListener('pointerdown',e=>{
  if(e.button!==0||points.size>=2)return;
  if(!points.size){ignoreUntil=0;moved=false}
  points.set(e.pointerId,localXY(e));
  held=sampleTouch();
  if(points.size>1){
   moved=true;
   for(const id of points.keys())svg.setPointerCapture(id);
  }
 });
 svg.addEventListener('pointermove',e=>{
  if(!points.has(e.pointerId))return;
  points.set(e.pointerId,localXY(e));
  const now=sampleTouch(),dx=now[0]-held[0],dy=now[1]-held[1];
  if(!moved&&Math.hypot(dx,dy)<5)return;
  if(!moved){moved=true;svg.setPointerCapture(e.pointerId)}
  svg.classList.add('hand');
  view.x-=dx/view.z;view.y-=dy/view.z;
  if(now[2]&&held[2])magnify(now[2]/held[2],now[0],now[1]);
  held=now;keep();requestPaint();
 });
 function finish(e){
  if(!points.delete(e.pointerId))return;
  if(moved)ignoreUntil=performance.now()+400;
  if(points.size)held=sampleTouch();
  else{held=null;svg.classList.remove('hand')}
 }
 for(const evt of ['pointerup','pointercancel'])svg.addEventListener(evt,finish);
 svg.addEventListener('pointerleave',e=>{if(!svg.hasPointerCapture(e.pointerId))finish(e)});
 svg.addEventListener('wheel',e=>{
  if(e.ctrlKey||e.metaKey)return;
  e.preventDefault();
  const delta=e.deltaY*(e.deltaMode===1?20:e.deltaMode===2?height:1);
  magnify(Math.exp(-clamp(delta,-200,200)*.0024),...localXY(e));
 },{passive:false});
}
function detach(){
 if(!root)return;
 returnState={path:address(),shown:{...shown},view:{...view},peers:state.peers.slice(),width,height,scroll:info.scrollTop,open:get('mapMethod').open};
 observer?.disconnect();observer=null;
 if(repaint)cancelAnimationFrame(repaint);
 root=null;repaint=0;held=null;
}
function mount(path,renew=false){
 state=parse(path);
 const previous=!renew&&returnState&&returnState.path===address()?returnState:null;
 shown=previous?{...previous.shown}:defaults();
 if(previous)state.peers=previous.peers;
 get('root').innerHTML=layout();root=get('geo');svg=get('mapArt');frame=get('mapWindow');info=get('mapInfo');
 legend();panel();measure();locate();
 if(previous){
  get('mapMethod').open=previous.open;
  if(Math.abs(width-previous.width)<20&&Math.abs(height-previous.height)<20)view={...previous.view};
  info.scrollTop=previous.scroll;
 }
 paint();
 root.addEventListener('click',click);root.addEventListener('change',choose);root.addEventListener('keydown',keysOnMap);
 gestures();
 observer=new ResizeObserver(()=>{
  if(!root||frame.clientWidth===width&&frame.clientHeight===height)return;
  measure();locate();requestPaint();
 });
 observer.observe(frame);
}
return {mount,detach,address,recordNav};
})();

