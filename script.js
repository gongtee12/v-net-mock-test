// ========================================
// V-NET MOCK EXAMINATION SYSTEM
// ========================================

// คลังข้อสอบตัวอย่าง
const questionBank = [
    {
        topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "ข้อใดกล่าวถึงวิสัยทัศน์ (Vision) ขององค์กรได้ถูกต้องตามหลักการมากที่สุด",
        options: [
            "การระบุเหตุและผลของการดำเนินอยู่ขององค์กร",
            "กรอบในการตัดสินใจและมาตรฐานสำหรับวัดผลการดำเนินงาน",
            "เป้าหมายระยะสั้นที่สามารถวัดผลได้ชัดเจน",
            "กฏระเบียบที่เป็นทางงการซึ่งทุกคนต้องปฏิบัติตาม",
            "ภาพอนาคตที่องค์กาต้องการจะให้เกิดขึ้นในระยะยาว"
        ],
        answer: 4,
        explanation: "วิสัยทัสน์ คือ ภาพอนาคตขององค์กรและการสร้างแรงบันดาลใจให้แก่บุคลากรทุกคนภายในองค์กร"
    },
    {
        topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "ข้อใดคือคำนิยามของภารกิจ (Mission) ขององค์กร ",
        options: [
            "สิ่งที่องค์กรคาดหวังให้เกิดขึ้นในอนาคต",
            "ผลลัพธ์ที่องค์กรต้องการบรรลุเป้าหมายในภาพกว้าง",
            "เหตุผลของการดำเนินอยู่ขององค์กรในปัจจุบัน",
            "แผนการดำเนินงานรายวันของบุคลากรที่ปฏิบัติงานภายในองค์กร",
            "การกำหนดลำดับชั้นในการตัดสินใจ    "
        ],
        answer: 2,
        explanation: "ภารกิจ คือ การระบุถึงเหตุผลของการดำเนินการขององค์กรหรือบริษัทที่มีความชัดเจนในการปฏิบัติงาน"
    },
    {
        topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "ข้อใดคือความแตกต่างที่ชัดเจนที่สุดระหว่างข้อปฏิบัติ (Practices) และกฏระเบียบ (Regulations)",
        options: [
            "ข้อปฏิบัติมีไว้เพื่อลงโทษ ส่วนกฏระเบียบมีไว้เพื่อสร้างความยืดหยุ่น",
            "ข้อปฏิบัติเป็นข้อบังคับที่ไม่สามารถปรับเปลี่ยนได้ ส่วนกฏระเบียบจะมีความยืดหยุ่น",
            "ข้อปฏิบัติเป็นสิ่งที่ต้องทำ ส่วนกฏระเบียบเป็นสิ่งที่ควรทำ",
            "ข้อปฏิบัติใช้กับพนักงานบางกลุ่ม ส่วนกฏระเบียบใช้กับทุกคน",
            "ข้อปฏิบัติเน้นประสิทธิภาพของาน ส่วนกฏระเบียบเน้นความเป้นทางการและบทลงโทษ"
        ],
        answer: 4,
        explanation: "ข้อปฏิบัติเป็นแนวทางที่มีความยืดหยุ่นกว่าและเน้นประสิทธิภาพของงาน ในขณะที่กฏรเบียบเป็นข้อบังคับที่เป็นทางการ มีความเข้มงวด และมีบทลงโทษหากไม่ปฏิบัติตาม"
    },
    {
        topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "ข้อใดต่อไปนี้ไม่ใช่ความสำคัญของการมีข้อปฏิบัตติและกฏระเบียบภายในองค์กร",
        options: [
            "สร้างความเป็นระเบียบและลดความไม่แน่นอนที่อาจจะเกิดขึ้น",
            "ส่งเสริมความเสมอภาคและความเป็นธรรมในการปฏิบัติงาน",
            "ยกระดับประสิทธิภาพและประสิทธิผลในการปฏิบัติงานภายในองค์กร",
            "เพิ่มความคล่องตัวในการปฏิบัติานให้มากยิ่งขึ้น",
            "ป้องกันความเสี่ยงและส่งเสริมความปลอดภัยให้กับบุคลากรในองค์กร"
        ],
        answer: 3,
        explanation: "การมีกฏระเบียบที่เข้มงวดอาจทำให้การทำงานมีความคล่องตัวลดลง แต่จะช่วยสร้างความเป็นระเบียบและลดความไม่แน่นอนที่จะเกิดขึ้น"
    },
    {
        topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "ข้อใดคือความหมายของบทบาท (Role) ในการปฏิบัติงานภายในองค์กร",
        options: [
            "ตำแหน่งหรือสถานะที่มาพร้อมกับความหวัง",
            "เป็นการสำนึกต่อผลลัพธ์ของงานที่จะเกิดขึ้นต่อไปในอนาคต",
            "เป็นภาระงานที่ต้องทำให้เสร็จสิ้น",
            "การพัฒนาความรู้ความสามารถของตนเองในขณะที่กำลังปฏิบัติงานภายในองค์กร",
            "การยอมรับข้อผิดพลาดในการปฏิบัติงาน"
        ],
        answer: 0,
        explanation: "บทบาท หมายถึง ตำแหน่งหรือสภานะที่แต่ละคนมีภายในองค์กร ซึ่งมาพร้อมกับความคาดหวังในพฤติกรรมและการกระทำที่องค์กรกำหนดไว้สำหรับตำแหน่งนั้นๆในการปฏิบัติงาน"
    },
    {
        topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "ข้อใดคือองค์รประกอบสำคัญของการมีความรับผิดชอบต่อสังคม",
        options: [
            "การทำกำไรให้ได้สูงที่สุดให้กับผู้ถือหุ้น",
            "การมุ่งเน้นแต่ผลประโยชน์ของบุคลากรที่ปฏิบัติงานภายในองค์กร",
            "การปฏิบัติตามคำสั่งอย่าเคร่งครัด",
            "การคำนึงถึงผลกระทบของการทำงานที่มีต่อส่วนรวมและสิ่งแวดล้อม",
            "การลดต้นทุนการผลิตให้ได้มากที่สุด"
        ],
        answer: 3,
        explanation: "ความรับผิดชอบต่อสังคมเป็นหนึ่งในองค์ประกอบสำคัญของความรับผิดชอบ"
    },
    {
        topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "สถานการณ์ : องค์กรใหญ่แห่งหนึ่งในประเทศไทยมีเป้าหมาย 'ลดต้นทุนการผลิตลง 20% ภายในปี พ.ศ. 2569 จากข้อความข้างต้นจัดอยู่ในส่วนใดของการวางแผนเชิงกลยุทธ์ขององค์กร'",
        options: [
            "เป้าหมาย",
            "ภารกิจ",
            "วิสัยทัศน์",
            "คุณค่า",
            "พันธกิจ"
        ],
        answer: 0,
        explanation: "เป้าหมาย คือ ผลลัพธ์ที่องค์กรต้องการให้เกิดขึ้นในภาพรวม โดยปกติจะเป็นเป้าหมายเชิงคุณภาพที่มีระยะเวลาจำกัดในการที่จะบรรลุเป้าหมาย"
    },
    {
        topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "การที่องค์กรต่างๆ มีกำหนดการให้บุคลากรทุกคนสวมเครื่องแต่งกายที่เป็นยูนิฟอร์มประจำองค์กรในวันจันทร์-ศุกร์ จัดเป็นกฏระเบียบภายในองค์กร เพราะเหตุใด",
        options: [
            "เพื่อสร้างความยืดหยุ่นในการแต่งกาย",
            "เป็นข้อบังคับที่กำหนดให้ต้องปฏิบัติตามอย่างเคร่งครัด",
            "เพื่อส่งเสริมให้พนักงานทำงานได่คร่องตัวมากยิ่งขึ้น",
            "เพื่อลดความขัดแย้งระหว่างเพื่อนร่วมงาน",
            "เป็นแนวทางในการทำงานที่จะเกิดประสิทธิภาพมากยิ่งขึ้น"
        ],
        answer: 1,
        explanation: "กฏระเบียบ คือ ข้อบังคับหรือกฏเกณฑ์ที่เป็นทางการที่ทุกคนในองค์กรต้องยึดถือและปฏิบัติตามอย่างเคร่งครัด"
    },
    {
        topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "สถานการณ์ : นาย ก. ซึ่งเป็นพนักงานขาย ได้รับคำสั่งให้ปิดยอดขายให้ได้ตามเป้าหมายที่องค์กรกำหนดไว้ การที่นาย ก. พยายามขายสินค้าเพื่อให้บรรลุเป้าหมายที่ได้รับมอบหมาย จัดเป็นบริบทใดในการปฏิบัติงาน",
        options: [
            "บทบาท",
            "หน้าที่",
            "ความรับผิดชอบ",
            "เจตคติ",
            "คุณธรรม"
        ],
        answer: 1,
        explanation: "หน้าที่ คือ ภาระงานหรือกิจกรรมที่ถูกกำหนดให้ต้องปฏิบัติอย่างเฉพาะเจาะจงตามบทบาทที่ได้รับ ซึ่งเป็นสิ่งที่ต้องทำให้เสร็จลุล่วงตามที่ได้รับมอบหมาย"
    },
    {
        topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "องค์กรแห่งหนึ่งจัดกิจกรรมให้บุคลากรไปปลูกป่าชายเลยเพื่อเพิ่มพื้นที่สีเขียว ซึ่งกิจกรรมดังกล่าวสะท้อนถึงการมีความรับผิดชอบต่อสิ่งใดมากที่สุด",
        options: [
            "บุคลากร",
            "ลูกค้า",
            "คู่ค้า",
            "สังคมและสิ่งแวดล้อม",
            "ผู้ถือหุ้น"
        ],
        answer: 3,
        explanation: "การปลูกป่าเป็นการกระทำที่เป็นประโยชน์ต่อสิ่งแวดล้อมและสังคมในภาพรวม ซึ่งเป็นหนึ่งในกลุ่มผู้มีส่วนเสียสำคัญที่องค์กรต้องคำนึงถึง"
    },
    {
         topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "ข้อใดคือคุณค่าหลักของการมีทักษะอาชีพที่สามารถประยุกต์ใช้ในการปฏิบัติงานภายในองค์กรไดเอย่างมีประสิทธิภาพ",
        options: [
            "ทำให้เกิดการแข่งขันภายในองค์กรสูงขึ้น",
            "ช่วยให้บุคลากรในองค์กรทำงานเฉพาะทางได้อย่างชำนาญและมีคุณภาพ",
            "ส่งเสริมให้พนักงานสามารถหลีกเลี่ยงกฏระเบียบที่ไม่จำเป็น",
            "ทำให้องค์กรจำเป็นที่จะต้องพึ่งพาเทคโนโลยีเพิ่มมากขึ้น",
            "ลดความจำเป็นในการฝึกอบรมและพัฒนาบุคลากร"
        ],
        answer: 1,
        explanation: "คุณค่าของการมีทักษะอาชีพ คือ การทำให้บุคลากรมีความชำนาญในงานรับผิดชอบ ส่งผลให้ปฏิบัติงานได้อย่างมีประสิทธิภาพและมีคุณภาพตามมาตรฐาน"
    },
    {
         topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "จากข้อความ 'ถ้าเปรียบการเดินทาง วิสัยทัศน์ คือ จดหมายปลานทาง' แล้วเส้นทางที่ใช้ในการเดินทางไปสู่จุดหมายนั้นคือสิ่งใด",
        options: [
            "ภารกิจ",
            "เป้าหมาย",
            "โครงสร้างที่เป็นระบบ",
            "ลูกค้า",
            "ปรัชญา"
        ],
        answer: 0,
        explanation: "ภารกิจขององค์กรเปรีบยเป็นเส้นทางที่เลือกใช้ในการเดินทางเพื่อมุ่งหน้าไปยังจุดหมายหรือวิสัยทัศน์"
    },
    {
         topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "ข้อใดคือคำนายามความหมายของความรับผิดชอบต่อสังคมขององค์กร (Corporate Social Responsibility: CSR)",
        options: [
            "การบริจาคเงินให้กับมูลนิธิต่างๆ",
            "การทำการกุศลเพื่อสร้างภาพลักษณ์ที่ดีให้กับองค์กรในระยะยาว",
            "การดำเนินงานโดยคำนึงถึงผลกระทบต่อสังคมและสิ่งแวดล้อมควบคู่ไปกับผลกำไรที่จะเกิดขึ้นภายในองค์กร",
            "การเพิ่มผลกำไรให้กับผู้ถือหุ้น",
            "การปฏิบัติตามกฏหมายและข้อบังคับของสังคม"
        ],
        answer: 2,
        explanation: "CSR หมายถึง การดำเนินกิจกรรมที่คำนึงถึงผลกระทบต่อสังคมและสิ่งแวดล้อม โดยมีเป้าหมายสูงสุดคือการสร้างความสำเร็จทางเศรษฐกิจควบคู่ไปกับการพัฒนาอย่างยั่งยืน"
    },
    {
         topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "ถ้าบุคลากรภายในองค์กรไม่เข้าในภารกิจขององค์กรอย่างชัดเจนเท่าที่ควร จะส่งผลกระทบต่อองค์กรอย่างไร",
        options: [
            "บุคลากรจะไม่สามารถทำงานให้เสร็จสิ้นได้มีคุณภาพ",
            "องค์กรจะไม่สามารถสร้างวิสัยทัศน์ได",
            "การปฏิบัติงานของพนักงานจะมีทิศทางที่ไม่สอดคล้องกับเป้าหมายขององค์ฏร",
            "องค์กรจะไม่สามารถทำกำไรได้",
            "บุคลากรจะไม่ทราบหน้าที่และงานในความรับผิดชอบของตนเอง"
        ],
        answer: 2,
        explanation: "ภารกิจ คือ สิ่งที่องค์กรทำนปัจจุบันเพื่อมุ่งไปสู่การบรรลุวิสัยทัศน์ หากพนักงานไม่เข้าใจภารกิจ การปฏิบัติงานของแต่ละคนจะไม่สอดคล้องกับทิศทางและเป้าหมายขององค์กรโดยรวม"
    },
    {
         topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "สถานการณ์ : นาย ก. เป็นหัวหน้าทีมและต้องการให้สมาชิกในทีมททำงานร่วมกันได้อย่างราบรื่นและมีประสิทธิภาพตามหลักการจัดการองค์กกร ในฐานะหัวหน้าทีม นาย ก. ควรเน้นย้ำสมาชิกในทีมในเรื่องใดมากที่สุด",
        options: [
            "การส้รางแรงบันดาลใจให้บุคลากรคนอื่นๆในทีม",
            "การกำหนดบทลงโทษที่รุนแรงหากไม่ปฏิบัติตามข้อบังคับของทีม",
            "การส้รางความท้าทายในเป้าหมายระยะสั้นร่วมกัน",
            "การแบ่งงานและกำหนดหน้าที่ความรับผิดชอบในงานที่แต่ละคนในทีมได้รับมอบหมายอย่างชัดเจน",
            "การลดขั้นตอนและกฏระเบียบในการทำงาน"
        ],
        answer: 3,
        explanation: "การแบ่งงานกันทำ เป็นลักษณะสำคัญขององค์กรที่จะทำให้เกิดความชำนาญเฉพาะด้าน และทำให้การทำงานร่วมกันเป็นไปอย่างราบรื่น"
    },
    {
         topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "สถานการณ์ : หาก นาย ข. ได้รับมอบหมายให้คิดและจัดทำวิสัยทัศน์ให้กับองค์กรแห่งหนึ่งข้อใดคือแนวทางที่ไม่ควรปฏิบัติมากที่สุด",
        options: [
            "ทำให้วิสัยทัศน์มีความท้าทายแต่สามารถเป็นจริงได้",
            "มุ่งเน้นไปที่การเติบโตและการเปลี่ยนแปลงในทางที่ดีมากยิ่งขึ้น",
            "คิดวิสัยทัศน์ให้มีความชัดเจนและสื่อสารให้คนในองค์กรเข้าใจได้ง่าย",
            "ส้รางแรงบันดาลใจให้บุคลากรให้เกิดความมุ่งมั่นในการพัฒนาองค์กรต่อไปให้ดีขึ้น",
            "ระบุถึงผลิตภัณฑ์หรือบริการที่องค์กรผลิต พัฒนา หรือให้บริการ"
        ],
        answer: 4,
        explanation: "การระบุถึงผลิตภัณฑ์หรือบริการเป็นส่วนหนึ่งของภารกิจ (Mission) ไม่ใช่ส่วนประกอบของวิสัยทัศน์ (Vision)"
    },
    {
         topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "ทักษะการสร้างความสัมพันธ์กับสมาชิกในทีมมีความสำคัญต่อการทำงานอย่างไร",
        options: [
            "ช่วยให้การปฏิบัติงานมีประสิทธิภาพและรวดเร็วยิ่งขึ้น",
            "ช่วยให้การสื่อสารระหว่างสมาชิกมีประสิทธิภาพและลดความผิดพลาด",
            "ช่วยสร้างความไว้วางใจและความสามัคคีในการทำงานร่วมกัน",
            "ช่วยให้ทีมไม่ต้องพึ่งพาผู้เชี่ยวขาญจากภายนอกองค์กร",
            "ช่วยให้ผลงานที่ผลิตออกมามีคุณภาพที่ดียิ่งขึ้น"
        ],
        answer: 2,
        explanation: "การสร้างความสัมพันธ์เป็นรากฐานที่ส่งเสริมให้เกิดความเชื่อมั่นและความสามัคคี ทำให้ทีมทำงานร่วมกันได้อย่างราบรื่น"
    },
    {
         topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "'ทีมพัฒนาผลิตภัณฑ์ใหม่ยังขาดข้อมูลเชิงลึกเกี่ยวกับความต้องการที่แท่จริงของกลุ่มลูกค้าเป้าหมาย'จากข้อความข้างต้น ผู้เรียนจะเลือกใช้วิธีการใดเพื่อให้ได้ข้อมูลที่เหมาะสมที่สุด",
        options: [
            "สร้างผลิตภัณฑ์ตามสมมติฐานที่ทีมคาดการณ์ว่าลูกค้าจะพึงพอใจ",
            "ทำการศึกษาและวิเคราะห์ผลิตภัณฑ์ที่คล้ายคลึงกันของคู่แข่งในท้องตลาด",
            "เน้นการออกแบบผลิตภัณฑ์ให้มีคุณภาพและรูปลักษร์ที่สวยงามเป็นหลัก",
            "ดำเนินการวิจัยตลาดด้วยการจัดทำแบบสอบถามและการสัมภาษณ์กลุ่มลูกค้าเป้าหมายโดยตรง",
            "ขอคำปรึกษาจากผู้เชี่ยงชาญในอุตสาหกรรมเพียวอย่างเดียว"
        ],
        answer: 3,
        explanation: "การวิจัยตลาดด้วยการสำรวจและสัมภาษณ์กลุ่มเป้าหมายโดยตรง เป็นวิธีการที่ช่วยให้ได้ข้อมูลเชิงลึกที่แม่นยำที่สุด"
    },
    {
         topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "ข้อใดที่เป็นปัจจัยสำคัญที่สุดในการสร้างวัฒนธรรมการแลกเปลี่ยนเรียนรู้ร่วมกันในทีม",
        options: [
            "การกำหนดให้สมาชิกทุกคนต้องนำเสนอผลงานของตนเองเป็นประจำและสม่ำเสมอ",
            "การสร้างบรรยากาศที่ปลอดภัยซึ่งสมาชิกทุกคนกล้าแสดงความคิดเห็นโดยไม่ต้องกังวล",
            "การจัดให้มีการประชุมทีมบ่อยครั้ง",
            "การให้รางวัลตอบแทนแก่สมาชิกในองค์กรที่แบ่งปันความรู้ได้มากที่สุด",
            "การกำหนดเป้าหมายหารทำงานที่มีความท้าทายสูงเพื่อกระตุ้นให้เกิดการเรียนรู้"
        ],
        answer: 1,
        explanation: "บรรยากาศที่ปลอดภัยเป็นหัวใจสำคัญที่ช่วยให้ทุกคนกล้าที่จะแบ่งปันและเรียนรู้จากประสบการณ์ของกันและกัน"
    },
    {
         topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "สถานการณ์ : หากทีมของนางสาว G ได้รับมอบหมายให้ทำความสะอาดพื้นที่ปฏิบัติงาน แต่นางสาว G สังเกตว่าเพื่อนร่วมทีมกำลังทำความสะอาดบริเวณที่มีสิ่งสกปรกสะสมอยู่มาก นางสาว G ควรมีพฤติกรรมอย่างไรจึงจะแสดงถึงการเป็นสมาชิกที่ดีของทีม",
        options: [
            "ปล่อยให้เพื่อนรับผิดชอบในส่วนของตนเอง",
            "บอกให้เพื่อนเปลี่ยนไปทำงานในส่วนอื่นที่ง่ายกว่า",
            "เข้าไปช่วยเพื่อนทำความสะอาดบริเวณนั้นเพื่อแบ่งเบาภาระและให้งานเสร็จเร็วขึ้น",
            "แจ้งหัวหน้าทีมว่าเพื่อน่รวมทีมไม่สามารถำงานในส่วนของตนเองได้",
            "ทำความสะอาดเฉพาะในส่วนที่ตนเองรับผิดชอบให้เสร็จสิ้นโดยเร็ว"
        ],
        answer: 2,
        explanation: "การเข้าช่วยเพื่อนแสดงถึงการมีน้ำใจและการช่วยเหลือซึ่งกันและกันเพื่อเป้าหมายร่วมกันของทีม"
    },
    {
         topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "สถานการณ์ : หากผู้เรียนเป็นผู้ประสานงานระหว่างทีม A และ ทีม B และพบว่าทั้งสองทีมมีความเห็นไม่ตรงกันในรายละเอียดของโครงการ ผู้เรียนจะดำเนินการอย่างไรเพื่อสื่อสารและประสานงานแย่างมีประสิทธิภาพ",
        options: [
            "ขอให้ทั้งสองฝ่ายยอมรับในความคิดเห็นของอีกฝ่ายเพื่อยุติควาดขัดแย้ง",
            "ขอให้ทั้งสองฝ่ายนำเสนอเหตุผลและข้อมูลที่สนับสนุนแนวคิดของตนเองอย่างเป็นกลาง",
            "ตัดสินใจเลือกแนวทางหนึ่งด้วยตนเองโดยไม่ปรึกษาเพิ่มเติม",
            "เลื่อนการตัดสินใจในเรื่องนี้ออกไปก่อนอย่างไม่มีกำหนด",
            "ให้หัวหน้าทีมเป็นผู้ตัดสินใจเลือกแนวทางที่เหมาะสม"
        ],
        answer: 1,
        explanation: "การเปิดโอกาสให้แต่ละฝ่ายนำเสนอเหตุผลอย่างเป็นกลาง จะช่วยให้ทีมสามารถหาทางออกร่วมกันบนพื้นฐานของข้อเท็จจริง"
    },
    {
         topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "",
        options: [
            "",
            "",
            "",
            "",
            ""
        ],
        answer: 2,
        explanation: ""
    },
    {
         topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "",
        options: [
            "",
            "",
            "",
            "",
            ""
        ],
        answer: 2,
        explanation: ""
    },
    {
         topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "",
        options: [
            "",
            "",
            "",
            "",
            ""
        ],
        answer: 2,
        explanation: ""
    },
    {
         topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "",
        options: [
            "",
            "",
            "",
            "",
            ""
        ],
        answer: 2,
        explanation: ""
    },
    {
         topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "",
        options: [
            "",
            "",
            "",
            "",
            ""
        ],
        answer: 2,
        explanation: ""
    },
    {
         topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "",
        options: [
            "",
            "",
            "",
            "",
            ""
        ],
        answer: 2,
        explanation: ""
    },
    {
         topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "",
        options: [
            "",
            "",
            "",
            "",
            ""
        ],
        answer: 2,
        explanation: ""
    },
    {
         topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "",
        options: [
            "",
            "",
            "",
            "",
            ""
        ],
        answer: 2,
        explanation: ""
    },
    {
         topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "",
        options: [
            "",
            "",
            "",
            "",
            ""
        ],
        answer: 2,
        explanation: ""
    },
    {
         topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "",
        options: [
            "",
            "",
            "",
            "",
            ""
        ],
        answer: 2,
        explanation: ""
    },
    {
         topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "",
        options: [
            "",
            "",
            "",
            "",
            ""
        ],
        answer: 2,
        explanation: ""
    },
    {
         topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "",
        options: [
            "",
            "",
            "",
            "",
            ""
        ],
        answer: 2,
        explanation: ""
    },
    {
         topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "",
        options: [
            "",
            "",
            "",
            "",
            ""
        ],
        answer: 2,
        explanation: ""
    },
    {
         topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "",
        options: [
            "",
            "",
            "",
            "",
            ""
        ],
        answer: 2,
        explanation: ""
    },
    {
         topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "",
        options: [
            "",
            "",
            "",
            "",
            ""
        ],
        answer: 2,
        explanation: ""
    },
    {
         topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "",
        options: [
            "",
            "",
            "",
            "",
            ""
        ],
        answer: 2,
        explanation: ""
    },
    {
         topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "",
        options: [
            "",
            "",
            "",
            "",
            ""
        ],
        answer: 2,
        explanation: ""
    },
    {
         topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "",
        options: [
            "",
            "",
            "",
            "",
            ""
        ],
        answer: 2,
        explanation: ""
    },
    {
         topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "",
        options: [
            "",
            "",
            "",
            "",
            ""
        ],
        answer: 2,
        explanation: ""
    },
    {
         topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "",
        options: [
            "",
            "",
            "",
            "",
            ""
        ],
        answer: 2,
        explanation: ""
    },
    {
         topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "",
        options: [
            "",
            "",
            "",
            "",
            ""
        ],
        answer: 2,
        explanation: ""
    },
    {
         topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "",
        options: [
            "",
            "",
            "",
            "",
            ""
        ],
        answer: 2,
        explanation: ""
    },
    {
         topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "",
        options: [
            "",
            "",
            "",
            "",
            ""
        ],
        answer: 2,
        explanation: ""
    },
    {
         topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "",
        options: [
            "",
            "",
            "",
            "",
            ""
        ],
        answer: 2,
        explanation: ""
    },
    {
         topic: "สมรรถนะที่จำเป็นในการทำงานจำนวน 46 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "",
        options: [
            "",
            "",
            "",
            "",
            ""
        ],
        answer: 2,
        explanation: ""
    },
    {
         topic: "สมรรถนภาษาอังกฤษ โดยใช้แนวทางแบบ CEFR (English Competency) จำนวน 32 ข้อ แบบ ปรนัย 5 ตัวเลือก",
        question: "",
        options: [
            "",
            "",
            "",
            "",
            ""
        ],
        answer: 2,
        explanation: ""
    },
];

// ข้อสอบที่ใช้จริงในแต่ละรอบ (สุ่มลำดับข้อและลำดับตัวเลือก ใหม่ทุกครั้งที่เริ่มสอบ)
let questions = questionBank;

function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function buildShuffledQuestions() {
    // เลือกเฉพาะข้อสอบของหัวข้อที่ผู้สอบเลือก
    const ids = questionBank.map((q, id) => id).filter(id =>
        currentTopic === "__all__" || questionBank[id].topic === currentTopic);

    return shuffleArray(ids).map(id => {
        const q = questionBank[id];
        const order = shuffleArray(q.options.map((o, i) => i)); // order[ตำแหน่งใหม่] = ตำแหน่งเดิม
        return {
            id,
            order,
            question: q.question,
            options: order.map(i => q.options[i]),
            answer: order.indexOf(q.answer),
            explanation: q.explanation
        };
    });
}


// ========================================
// ตัวแปรระบบ
// ========================================

let candidate = null;

let currentQuestion = 0;

let userAnswers = [];

// เวลาทำข้อสอบ (นาที) - แก้ตัวเลขนี้ที่เดียวเพื่อเปลี่ยนเวลา
const EXAM_MINUTES = 30;

// ===== ตั้งค่า Google Sheets =====
// วาง URL ของ Web app (ลงท้ายด้วย /exec) จาก Apps Script ที่นี่
// ถ้าเว้นว่างไว้ ระบบจะไม่ส่งข้อมูลไปที่ไหน
const SHEET_URL = "https://script.google.com/macros/s/AKfycbyMM05JryuFy5i2-ZbgJUJiU8uhRxvqp36tOhOOzbxqwo3G66N4Nme1IVGbJpBdgmw7Yw/exec";
// ต้องตรงกับ SECRET ในไฟล์ Code.gs
const SHEET_KEY = "15287452";

let remainingTime = EXAM_MINUTES * 60;

let timerInterval = null;

let examStarted = false;

let examFinished = false;
let attemptId = null;
let maxReached = 0; // ข้อที่ไกลที่สุดที่เคยไปถึง (ย้อนกลับได้ แต่ข้ามไปข้างหน้าไม่ได้)
let examStartTime = 0;
let leaveCount = 0;
let isAway = false;


// ========================================
// หน้าต่างแจ้งเตือนกลางจอ (ใช้แทน alert / confirm)
// ========================================

let dialogOnConfirm = null;

// แสดงหน้าต่างกลางจอ
// - ใส่ cancelText เมื่อต้องการให้มีปุ่มยกเลิก (แบบถามยืนยัน)
// - onConfirm คือฟังก์ชันที่จะทำเมื่อกดปุ่มยืนยัน
function showDialog({
    title = "แจ้งเตือน",
    message,
    confirmText = "ตกลง",
    cancelText = null,
    onConfirm = null
}) {

    document.getElementById("dialogTitle").textContent = title;

    document.getElementById("dialogMessage").textContent = message;

    const confirmButton = document.getElementById("dialogConfirm");

    const cancelButton = document.getElementById("dialogCancel");

    confirmButton.textContent = confirmText;

    cancelButton.textContent = cancelText || "";

    cancelButton.hidden = !cancelText;

    dialogOnConfirm = onConfirm;

    document.getElementById("dialogModal").hidden = false;

    confirmButton.focus();

}

// แจ้งข้อความสั้น ๆ มีปุ่ม "ตกลง" ปุ่มเดียว
function showNotice(message) {

    showDialog({ message });

}

function closeDialog() {

    document.getElementById("dialogModal").hidden = true;

    dialogOnConfirm = null;

}

function confirmDialog() {

    const action = dialogOnConfirm;

    closeDialog();

    if (action) {
        action();
    }

}

// คลิกพื้นหลังเพื่อปิดหน้าต่าง
document.getElementById("dialogModal").addEventListener(
    "click",
    event => {

        if (event.target.id === "dialogModal") {
            closeDialog();
        }

    }
);


// ========================================
// ระบบเมนูนำทาง
// ========================================

function showPage(pageId) {

    const protectedPages = [
        "instructionPage",
        "examPage",
        "resultPage",
        "reviewPage"
    ];

    // ต้องลงทะเบียนก่อน
    if (protectedPages.includes(pageId) && !candidate) {
        showNotice("กรุณาลงทะเบียนผู้เข้าสอบก่อน");
        pageId = "registerPage";
    }

    // ต้องอ่านคำชี้แจงและเริ่มสอบก่อน
    if (pageId === "examPage" && !examStarted) {
        showNotice("กรุณาเลือกหัวข้อก่อนเริ่มทำข้อสอบ");
        pageId = "instructionPage";
    }

    // ห้ามย้อนเข้าข้อสอบหลังส่งแล้ว
    if (pageId === "examPage" && examFinished) {
        showNotice("คุณได้ส่งข้อสอบเรียบร้อยแล้ว");
        pageId = "resultPage";
    }

    // ผลสอบและเฉลยต้องสอบเสร็จแล้ว
    if (
        (pageId === "resultPage" || pageId === "reviewPage")
        && !examFinished
    ) {
        showNotice("กรุณาทำแบบทดสอบให้เสร็จก่อน");
        pageId = candidate ? "instructionPage" : "registerPage";
    }

    // ห้ามเปลี่ยนข้อมูลผู้เข้าสอบระหว่างสอบ
    if (pageId === "registerPage" && examStarted && !examFinished) {
        showNotice("ไม่สามารถเปลี่ยนข้อมูลระหว่างทำข้อสอบได้");
        pageId = "examPage";
    }
 
    if (examStarted && !examFinished && pageId !== "examPage") {
    showNotice("ไม่สามารถออกจากหน้าสอบได้ระหว่างทำข้อสอบ");
    pageId = "examPage";
    }
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    // เปลี่ยนสถานะเมนู
    document.querySelectorAll(".nav-link").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === pageId
        );
    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// คลิกเมนูด้านบน
document.querySelectorAll(".nav-link").forEach(button => {

    button.addEventListener("click", () => {

        showPage(button.dataset.page);

    });

});


// ========================================
// ระบบลงทะเบียนผู้เข้าสอบ
// ========================================

document.getElementById("registerForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const name =
            document.getElementById("studentName").value.trim();

        const prefix = document.getElementById("studentPrefix").value;

        const age =
            Number(document.getElementById("studentAge").value);

        const school =
            document.getElementById("studentSchool").value.trim();

        const level =
            document.getElementById("studentLevel").value;

        const email =
            document.getElementById("studentEmail").value.trim();

        // ตรวจสอบข้อมูล
        if (!prefix || !name || !school || !level || !email) {
            showNotice("กรุณากรอกข้อมูลให้ครบถ้วน");
            return;
        }

        if (!Number.isInteger(age) || age < 1 || age > 100) {
            showNotice("กรุณากรอกอายุให้ถูกต้อง");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showNotice("กรุณากรอกอีเมลให้ถูกต้อง");
            return;
        }

        // บันทึกข้อมูลผู้เข้าสอบ
        // (เก็บไว้ในเบราว์เซอร์จนกว่าจะกดออกจากระบบ)
        setCandidate({
            name: prefix + name,
            prefix: prefix,
            age,
            school,
            level,
            email
        });

        showPage("instructionPage");

    }
);


// ป้องกันข้อความจากผู้ใช้ถูกตีความเป็น HTML
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}


// ========================================
// จัดเก็บข้อมูลผู้เข้าสอบ (จนกว่าจะกดออกจากระบบ)
// ========================================

const STORAGE_KEY = "vnetCandidate";

// ตั้งค่าข้อมูลผู้เข้าสอบ แสดงผลบนหน้าเว็บ และบันทึกลงเบราว์เซอร์
function setCandidate(data) {

    candidate = data;

    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(candidate));
    } catch (error) {
        // ถ้าเบราว์เซอร์ไม่อนุญาตให้บันทึก ระบบยังใช้งานได้ตามปกติ
        // เพียงแต่ข้อมูลจะหายเมื่อรีเฟรชหน้า
    }

    // แสดงชื่อผู้เข้าสอบ
    document.getElementById("userStatus").textContent =
        "ผู้เข้าสอบ: " + candidate.name;

    document.getElementById("logoutBtn").hidden = false;

    // เติมข้อมูลกลับในฟอร์มลงทะเบียน
    const pre = candidate.prefix || "";
    document.getElementById("studentPrefix").value = pre;
    document.getElementById("studentName").value = candidate.name.slice(pre.length);
    document.getElementById("studentAge").value = candidate.age;
    document.getElementById("studentSchool").value = candidate.school;
    document.getElementById("studentLevel").value = candidate.level;
    document.getElementById("studentEmail").value = candidate.email;

    updateLiveCandidateInfo();

}

// เรียกข้อมูลที่เคยบันทึกไว้กลับมาเมื่อเปิดหรือรีเฟรชหน้าเว็บ
function restoreCandidate() {

    let saved = null;

    try {
        saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    } catch (error) {
        return;
    }

    // ตรวจว่าข้อมูลครบและถูกต้องก่อนนำมาใช้
    if (
        saved
        && typeof saved.name === "string"
        && typeof saved.school === "string"
        && typeof saved.level === "string"
        && typeof saved.email === "string"
        && Number.isInteger(saved.age)
    ) {
        setCandidate(saved);
    }

}

// ออกจากระบบ: ลบข้อมูลผู้เข้าสอบทั้งหมด
function logout() {

    // ===== เพิ่มใหม่ =====
    if (examStarted && !examFinished) {
        showNotice("ไม่สามารถออกจากระบบได้ระหว่างทำข้อสอบ");
        return;
    }
    // ===== จบส่วนที่เพิ่ม =====

    let message = "ออกจากระบบและลบข้อมูลที่กรอกไว้หรือไม่?";

    showDialog({
        title: "ออกจากระบบ",
        message: message,
        confirmText: "ออกจากระบบ",
        cancelText: "ยกเลิก",
        onConfirm: () => {

            try {
                localStorage.removeItem(STORAGE_KEY);
            } catch (error) {
                // ไม่ต้องทำอะไร
            }

            // โหลดหน้าใหม่เพื่อล้างสถานะทั้งหมด
            location.reload();

        }
    });

}

// กลับหน้าแรก: ล้างผลการสอบ แต่ยังเก็บข้อมูลผู้เข้าสอบไว้
function goHome() {

    if (examStarted && !examFinished) {
        showNotice("ไม่สามารถออกจากหน้าสอบได้ระหว่างทำข้อสอบ");
        return;
    }
    document.body.classList.remove("exam-locked");

    clearInterval(timerInterval);

    examStarted = false;
    examFinished = false;
    currentQuestion = 0;
    userAnswers = [];
    remainingTime = EXAM_MINUTES * 60;

    updateTimer();

    document.getElementById("reviewArea").innerHTML = "";

    showPage("homePage");

}


// ========================================
// เริ่มต้นการสอบ
// ========================================

function startExam(topic) {

    if (!candidate) {
        showNotice("กรุณาลงทะเบียนก่อนเข้าสอบ");
        showPage("registerPage");
        return;
    }

    if (examStarted) {
        return;
    }
    if (!topic) return;
currentTopic = topic;
document.getElementById("examTopic").textContent =
    "องค์ประกอบที่ 1-6: " + (topic === "1-46" ? "องค์ประกอบที่ 1-6" : topic);
    "องค์ประกอบที่ 7: " + (topic === "47-78" ? "องค์ประกอบที่ 7" : topic);
    "หัวข้อ: " + (topic === "__all__" ? "ทุกหัวข้อ" : topic);

    examStarted = true;
    document.body.classList.add("exam-locked");
    attemptId = makeId();
    examStartTime = Date.now();
    maxReached = 0;

    currentQuestion = 0;

    questions = buildShuffledQuestions();

    userAnswers = new Array(questions.length).fill(null);

    remainingTime = EXAM_MINUTES * 60;

    examFinished = false;

    showPage("examPage");

    renderQuestion();

    renderQuestionNumbers();

    updateProgress();

    updateTimer();

    sendProgress();

    clearInterval(timerInterval);

    timerInterval = setInterval(() => {

        remainingTime--;

        updateTimer();

        if (remainingTime <= 0) {
            finishExam(true);
        }

    }, 1000);

}


// ========================================
// แสดงข้อสอบ
// ========================================

function renderQuestion() {

    const question = questions[currentQuestion];

    document.getElementById("questionNumber").textContent =
        `ข้อที่ ${currentQuestion + 1} จาก ${questions.length}`;

    document.getElementById("questionText").textContent =
        question.question;

    const optionsArea =
        document.getElementById("optionsArea");

    optionsArea.innerHTML = "";

    question.options.forEach((option, index) => {

        const label = document.createElement("label");

        label.className = "option";

        if (userAnswers[currentQuestion] === index) {
            label.classList.add("selected");
        }

        const radio = document.createElement("input");

        radio.type = "radio";

        radio.name = "answer";

        radio.value = index;

        radio.checked =
            userAnswers[currentQuestion] === index;

        radio.addEventListener("change", () => {

            if (examFinished) return;

            userAnswers[currentQuestion] = index;

            renderQuestion();

            renderQuestionNumbers();

            updateProgress();

        });

        const text = document.createElement("span");

        text.textContent =
            `${String.fromCharCode(65 + index)}. ${option}`;

        label.appendChild(radio);

        label.appendChild(text);

        optionsArea.appendChild(label);

    });

    // ตอบทีละข้อ ย้อนกลับและข้ามข้อไม่ได้
    const isLast = currentQuestion === questions.length - 1;
    const nextBtn = document.getElementById("nextBtn");

    nextBtn.disabled = userAnswers[currentQuestion] === null;

    const prevBtn = document.getElementById("prevBtn");
    prevBtn.disabled = currentQuestion === 0;

    nextBtn.textContent = isLast ? "ส่งข้อสอบ" : "ข้อถัดไป →";

}


// ========================================
// เปลี่ยนข้อสอบ
// ========================================

function nextQuestion() {

    if (!examStarted || examFinished) return;

    // ต้องตอบข้อนี้ก่อนจึงจะไปข้อต่อไปได้
    if (userAnswers[currentQuestion] === null) {
        showNotice("กรุณาตอบข้อนี้ก่อนไปข้อถัดไป");
        return;
    }

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        const isNew = currentQuestion > maxReached;
        if (isNew) maxReached = currentQuestion;

        renderQuestion();

        renderQuestionNumbers();

        if (isNew) sendProgress();

    } else {

        confirmSubmit();

    }

}


// ย้อนกลับไปดู/แก้คำตอบข้อก่อนหน้า
function previousQuestion() {

    if (!examStarted || examFinished) return;

    if (currentQuestion > 0) {

        currentQuestion--;

        renderQuestion();

        renderQuestionNumbers();

    }

}


// ========================================
// รายการหมายเลขข้อสอบ
// ========================================

function renderQuestionNumbers() {

    const container =
        document.getElementById("questionNumbers");

    container.innerHTML = "";

    questions.forEach((question, index) => {

        const button = document.createElement("button");

        button.className = "number-btn";

        button.textContent = index + 1;

        if (userAnswers[index] !== null) {
            button.classList.add("answered");
        }

        if (index === currentQuestion) {
            button.classList.add("current");
        }

        if (index > maxReached) {

            // ยังไม่ถึงข้อนี้ กดข้ามไม่ได้
            button.disabled = true;
            button.classList.add("locked");

        } else {

            // ข้อที่ผ่านมาแล้วกดย้อนไปดู/แก้ได้
            button.addEventListener("click", () => {

                if (examFinished) return;

                currentQuestion = index;

                renderQuestion();

                renderQuestionNumbers();

            });

        }

        container.appendChild(button);

    });

}


// ========================================
// ความคืบหน้าการทำข้อสอบ
// ========================================

function updateProgress() {

    const answered = userAnswers.filter(
        answer => answer !== null
    ).length;

    const percent =
        (answered / questions.length) * 100;

    document.getElementById("progressText").textContent =
        `${answered} / ${questions.length}`;

    document.getElementById("progressBar").style.width =
        `${percent}%`;

}


// ========================================
// ระบบจับเวลา
// ========================================

function updateTimer() {

    const minutes = Math.floor(remainingTime / 60);

    const seconds = remainingTime % 60;

    document.getElementById("timer").textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

}


// ========================================
// ส่งข้อสอบ
// ========================================

// กดปุ่ม "ส่งข้อสอบ" ครั้งแรก: แสดงหน้าต่างเตือนให้ตรวจคำตอบอีกครั้ง
function confirmSubmit() {

    if (!examStarted || examFinished) return;

    const unanswered = userAnswers.filter(
        answer => answer === null
    ).length;

    const unansweredText =
        document.getElementById("submitUnanswered");

    if (unanswered > 0) {
        unansweredText.textContent =
            `คุณยังไม่ได้ตอบ ${unanswered} ข้อ`;
        unansweredText.hidden = false;
    } else {
        unansweredText.hidden = true;
    }

    document.getElementById("submitModal").hidden = false;

}

function closeSubmitModal() {

    document.getElementById("submitModal").hidden = true;

}

// กดปุ่มยืนยันในหน้าต่างเตือน: ส่งคำตอบจริง
function submitAnswers() {

    finishExam(false);

}

// กด Esc หรือคลิกพื้นหลังเพื่อกลับไปตรวจข้อสอบ
document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        const dialog = document.getElementById("dialogModal");

        // ถ้ามีหน้าต่างแจ้งเตือนเปิดอยู่ ให้ปิดอันนั้นก่อน
        if (!dialog.hidden) {
            closeDialog();
        } else {
            closeSubmitModal();
        }

    }

});

document.getElementById("submitModal").addEventListener(
    "click",
    event => {

        if (event.target.id === "submitModal") {
            closeSubmitModal();
        }

    }
);


// ========================================
// คำนวณคะแนนและแสดงผล
// ========================================

function finishExam(timeUp = false) {

    if (examFinished) return;

    examFinished = true;

    document.body.classList.remove("exam-locked");

    clearInterval(timerInterval);

    closeSubmitModal();

    let correct = 0;

    questions.forEach((question, index) => {

        if (userAnswers[index] === question.answer) {
            correct++;
        }

    });

    const wrong = questions.length - correct;

    const percentage = Math.round(
        (correct / questions.length) * 100
    );

    document.getElementById("resultName").textContent =
        `ผู้เข้าสอบ: ${candidate.name}`;

    document.getElementById("scoreText").textContent =
        `${correct}/${questions.length}`;

    document.getElementById("correctCount").textContent =
        correct;

    document.getElementById("wrongCount").textContent =
        wrong;

    document.getElementById("percentText").textContent =
        `${percentage}%`;

    let message = "";

    if (percentage >= 80) {
        message = "ผลการทดสอบอยู่ในระดับดีมาก";
    } else if (percentage >= 60) {
        message = "ผลการทดสอบอยู่ในระดับดี";
    } else {
        message = "ควรทบทวนเนื้อหาและฝึกฝนเพิ่มเติม";
    }

    if (timeUp) {
        message += " (ระบบส่งข้อสอบอัตโนมัติเมื่อหมดเวลา)";
    }

    document.getElementById("resultMessage").textContent =
        message;

    showPage("resultPage");

    sendResultToSheet({
        score: correct,
        total: questions.length,
        percent: percentage,
        status: timeUp ? "หมดเวลา" : "ส่งแล้ว"
    });

}


// ========================================
// ระบบตรวจสอบเฉลย
// ========================================

function showReview() {

    if (!examFinished) {
        showNotice("กรุณาทำข้อสอบให้เสร็จก่อน");
        return;
    }

    const reviewArea =
        document.getElementById("reviewArea");

    reviewArea.innerHTML = "";

    questions.forEach((question, index) => {

        const userAnswer = userAnswers[index];

        const correctAnswer = question.answer;

        const isCorrect = userAnswer === correctAnswer;

        const item = document.createElement("div");

        item.className = "review-item";

        const heading = document.createElement("h3");

        heading.textContent =
            `ข้อ ${index + 1}. ${question.question}`;

        const userText = document.createElement("p");

        userText.textContent =
            userAnswer === null
                ? "คำตอบของคุณ: ไม่ได้ตอบ"
                : `คำตอบของคุณ: ${String.fromCharCode(65 + userAnswer)}. ${question.options[userAnswer]}`;

        userText.className =
            isCorrect ? "correct-answer" : "wrong-answer";

        const correctText = document.createElement("p");

        correctText.className = "correct-answer";

        correctText.textContent =
            `คำตอบที่ถูกต้อง: ${String.fromCharCode(65 + correctAnswer)}. ${question.options[correctAnswer]}`;

        const explanation = document.createElement("p");

        explanation.textContent =
            `คำอธิบาย: ${question.explanation}`;

        item.appendChild(heading);

        item.appendChild(userText);

        item.appendChild(correctText);

        item.appendChild(explanation);

        reviewArea.appendChild(item);

    });

    showPage("reviewPage");

}


// ========================================
// เริ่มต้นระบบ: เรียกข้อมูลผู้เข้าสอบที่เคยบันทึกไว้
// ========================================

// ===== บันทึกผลลง Google Sheets =====

const PENDING_KEY = "vnetPendingResults";
let flushing = false;

function makeId() {
    return Date.now().toString(36) + "-" +
        Math.random().toString(36).slice(2, 8);
}

function readPending() {
    try {
        const list = JSON.parse(localStorage.getItem(PENDING_KEY) || "[]");
        return Array.isArray(list) ? list : [];
    } catch (e) {
        return [];
    }
}

function writePending(list) {
    try {
        localStorage.setItem(PENDING_KEY, JSON.stringify(list));
    } catch (e) {}
}

function sendResultToSheet(result) {

    if (!SHEET_URL || !candidate) return;

    const payload = {
        secret: SHEET_KEY,
        attemptId: attemptId || makeId(),
        name: candidate.name,
        age: candidate.age,
        level: candidate.level,
        school: candidate.school,
        email: candidate.email,
        score: result.score,
        total: result.total,
        percent: result.percent,
        status: result.status,
        durationSec: examStartTime
        
            ? Math.round((Date.now() - examStartTime) / 1000)
            : 0,
        answers: userAnswers.map((a, i) => (questions[i].id + 1) + ":" + (a === null ? "-" : String.fromCharCode(65 + questions[i].order[a]))).join(",")
    };

    const list = readPending();
    list.push(payload);
    writePending(list);

    flushPending();
}

// ส่งความคืบหน้า (ใครเริ่มสอบ/ถึงข้อไหน) ไปที่แท็บ "กำลังสอบ" แบบไม่รอผล
function sendProgress(event = "progress") {

    if (!SHEET_URL || !candidate || !attemptId) return;

    const payload = {
        secret: SHEET_KEY,
        action: "progress",
        attemptId: attemptId,
        name: candidate.name,
        school: candidate.school,
        questionNo: currentQuestion + 1,
        answered: userAnswers.filter(a => a !== null).length,
        event: event,
        leaveCount: leaveCount,
    };

    try {
        fetch(SHEET_URL, {
            method: "POST",
            mode: "no-cors",
            keepalive: true,
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(payload)
        }).catch(() => {});
    } catch (e) {}
}

async function flushPending() {

    if (!SHEET_URL || flushing) return;

    flushing = true;

    try {
        let list = readPending();

        while (list.length) {

            const item = list[0];

            try {
                // no-cors: อ่านผลตอบกลับไม่ได้ จึงถือว่าสำเร็จเมื่อไม่มี network error
                await fetch(SHEET_URL, {
                    method: "POST",
                    mode: "no-cors",
                    headers: { "Content-Type": "text/plain;charset=utf-8" },
                    body: JSON.stringify(item)
                });
            } catch (e) {
                break; // ออฟไลน์ ไว้ลองใหม่ภายหลัง
            }

            list = readPending().filter(x => x.attemptId !== item.attemptId);
            writePending(list);
        }
    } finally {
        flushing = false;
    }
}

window.addEventListener("online", flushPending);

if (SHEET_URL) {
    const pt = document.getElementById("privacyText");
    if (pt) {
        pt.textContent =
            "ข้อมูลที่กรอก (ชื่อ-นามสกุล อายุ สถานศึกษา อีเมล) และผลสอบจะถูกบันทึกในเบราว์เซอร์ของคุณ และส่งไปเก็บใน Google Sheets ของผู้จัดสอบเพื่อใช้ในการประเมินผลเท่านั้น";
    }
}
function reportAway() {
    if (!examStarted || examFinished || isAway) return;
    isAway = true;
    leaveCount++;
    sendProgress("leave");
}
function reportBack() {
    if (!isAway) return;
    isAway = false;
    sendProgress("return");
    if (examStarted && !examFinished) {
        showNotice("ระบบบันทึกว่าคุณออกจากหน้าสอบ " + leaveCount + " ครั้ง");
    }
}
document.addEventListener("visibilitychange", () => {
    document.hidden ? reportAway() : reportBack();
});
window.addEventListener("blur", reportAway);
window.addEventListener("focus", reportBack);
window.addEventListener("beforeunload", () => {
    if (examStarted && !examFinished) { reportAway(); }
});

document.addEventListener("keydown", e => {
    const isReload = e.key === "F5" ||
        ((e.ctrlKey || e.metaKey) && e.code === "KeyR");
    if (isReload && examStarted && !examFinished) {
        e.preventDefault();
        showNotice("ไม่สามารถรีเฟรชหน้าได้ระหว่างทำข้อสอบ");
    }
});
let currentTopic = "";

function setupTopics() {
    const list = document.getElementById("topicList");
    list.innerHTML = "";

    const topics = [...new Set(questionBank.map(q => q.topic))];
    const items = topics.map(t => ({
        value: t,
        label: "องค์ประกอบที่ 1-6 สมรรถนะที่จำเป็นในการทำงาน จำนวน 46 ข้อ",
        icon: "📘",
        count: questionBank.filter(q => q.topic === t).length,
        all: false
    }));
    items.push({
        value: "1",
        label: "ทุกหัวข้อ",
        icon: "🎯",
        count: questionBank.length,
        all: true
    });

    items.forEach(item => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "topic-card" + (item.all ? " topic-all" : "");
        btn.innerHTML = `
            <span class="topic-icon">${item.icon}</span>
            <span class="topic-name">${escapeHTML(item.label)}</span>
            <span class="topic-meta">
                <span>📝 ${item.count} ข้อ</span>
                <span>⏱ ${EXAM_MINUTES} นาที</span>
            </span>
            <span class="topic-go">เริ่มสอบหัวข้อนี้ →</span>
        `;
        btn.addEventListener("click", () => {
            showDialog({
                title: "เริ่มทำข้อสอบ",
                message: `หัวข้อ: ${item.label}\nเมื่อเริ่มแล้วจะจับเวลาทันที`,
                confirmText: "เริ่มสอบ",
                cancelText: "ยกเลิก",
                onConfirm: () => startExam(item.value)
            });
        });
        list.appendChild(btn);
    });
}

// ========================================
// ธีมสี (เลือกสีที่สบายตา)
// ========================================

const THEME_KEY = "vnetTheme";

const THEMES = [
    { id: "classic", name: "แดง-เหลือง (เดิม)", color: "#b3121f" },
    { id: "sage",    name: "เขียวเซจ",          color: "#2e7d5b" },
    { id: "sky",     name: "ฟ้าอ่อน",           color: "#2a66a8" },
    { id: "paper",   name: "โทนกระดาษ ถนอมสายตา", color: "#d9a441" }
];

// อีโมจิลอยพื้นหลัง (แต่ละธีมใช้ชุดที่เข้ากับสี)
const FLOATER_SETS = {
    classic: ["📚", "✏️", "📝", "🎓", "⭐", "💡"],
    sage:    ["🌿", "🍃", "☘️", "📗", "🌳", "🦋"],
    sky:     ["☁️", "💧", "📘", "🕊️", "✨", "🌊"],
    paper:   ["📜", "✒️", "☕", "🕯️", "📖", "🍂"]
};

// ตำแหน่ง [ซ้าย%, บน%] เน้นริมซ้าย-ขวา เพราะตรงกลางเป็นเนื้อหา
const FLOATER_SPOTS = [
    [3, 12], [92, 8], [7, 38], [90, 30], [2, 62], [94, 55],
    [8, 84], [88, 80], [20, 92], [75, 90], [14, 22], [84, 18]
];

function buildFloaters(themeId) {

    const box = document.getElementById("floaters");

    if (!box) return;

    const set = FLOATER_SETS[themeId] || FLOATER_SETS.classic;

    box.innerHTML = "";

    FLOATER_SPOTS.forEach((spot, i) => {

        const el = document.createElement("span");

        el.className = "floater";
        el.textContent = set[i % set.length];
        el.style.left = spot[0] + "%";
        el.style.top = spot[1] + "%";
        el.style.fontSize = (26 + (i * 7) % 20) + "px";
        el.style.animationDuration = (8 + (i * 3) % 7) + "s";
        el.style.animationDelay = "-" + ((i * 2.3) % 9).toFixed(1) + "s";

        box.appendChild(el);

    });

}

function applyTheme(id) {

    if (!THEMES.some(t => t.id === id)) id = "classic";

    document.documentElement.setAttribute("data-theme", id);

    try {
        localStorage.setItem(THEME_KEY, id);
    } catch (e) {}

    buildFloaters(id);

    document.querySelectorAll(".theme-dot").forEach(dot => {
        dot.classList.toggle("active", dot.dataset.theme === id);
    });

}

function setupThemePicker() {

    const picker = document.getElementById("themePicker");

    THEMES.forEach(theme => {

        const dot = document.createElement("button");

        dot.type = "button";
        dot.className = "theme-dot";
        dot.dataset.theme = theme.id;
        dot.style.background = theme.color;
        dot.title = "ธีม: " + theme.name;
        dot.setAttribute("aria-label", "เปลี่ยนเป็นธีม " + theme.name);

        dot.addEventListener("click", () => applyTheme(theme.id));

        picker.appendChild(dot);

    });

    let saved = "classic";

    try {
        saved = localStorage.getItem(THEME_KEY) || "classic";
    } catch (e) {}

    applyTheme(saved);

}

setupThemePicker();

setupTopics();
restoreCandidate();
flushPending();
// ========================================
// อัปเดตกล่องข้อมูลผู้เข้าสอบแบบเรียลไทม์
// ========================================

function updateLiveCandidateInfo() {
    const box = document.getElementById("liveCandidateInfo");
    if (!box) return;

    const prefix = document.getElementById("studentPrefix").value;
    const name = document.getElementById("studentName").value.trim();
    const age = document.getElementById("studentAge").value.trim();
    const school = document.getElementById("studentSchool").value.trim();
    const level = document.getElementById("studentLevel").value;
    const email = document.getElementById("studentEmail").value.trim();

    const fullName = (prefix + name) || "-";

    box.innerHTML = `
        <strong>ข้อมูลผู้เข้าสอบ</strong><br>
        ชื่อ: ${escapeHTML(fullName)}<br>
        อายุ: ${age ? escapeHTML(age) : "-"} ปี<br>
        สถานศึกษา: ${school ? escapeHTML(school) : "-"}<br>
        ระดับการศึกษา: ${level ? escapeHTML(level) : "-"}<br>
        อีเมล: ${email ? escapeHTML(email) : "-"}
    `;
}

["studentPrefix", "studentName", "studentAge", "studentSchool", "studentLevel", "studentEmail"].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
        el.addEventListener("input", updateLiveCandidateInfo);
        el.addEventListener("change", updateLiveCandidateInfo);
    }
});

updateLiveCandidateInfo();