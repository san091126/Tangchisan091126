(() => {
    'use strict';

    // 雙語翻譯庫
    const i18nData = {
        zh: {
            cvTitle: "個人履歷",
            cvSubtitle: "中五理科生｜升學目標：澳門護理專業",
            phone: "手提電話",
            email: "電郵",
            locLabel: "居住地",
            schoolLabel: "就讀學校",
            targetLabel: "升學目標",
            tab1: "履歷概要",
            tab2: "學術及證照",
            tab3: "護理相關經歷",
            tab4: "專業技能",
            tab5: "升學與職業規劃",
            introTitle: "個人簡介",
            introText: "本人土生土長澳門，現就讀聖若瑟教區中學第五校中五年級理科班，預計2027年完成中學課程。中三起確定以護理作為長遠升學及職業方向，長期在家照顧長輩與弟妹，累積日常觀察、情緒安撫、基礎身體監護經驗，具備護士必備同理心與責任感。主修生物、化學，長期參加紅十字會安老義工與急救訓練，同時掌握多媒體製作，可獨立製作社區衛生教育宣傳素材。",
            strengthTitle: "核心競爭優勢（量化總結）",
            str1: "理科基礎紮實，生物、化學成績穩定，匹配護理先修課需求",
            str2: "紅十字會義工累計服務60+ 小時，安老陪伴、起居協助、社區衛教實戰經驗充足",
            str3: "三語溝通流利：粵語母語、普通話流暢、英語可應對基礎醫療對話，適合澳門多元病患環境",
            str4: "長期參與校內多支運動隊，體能充足，適合護理輪班、長時間站立高壓臨床工作",
            str5: "持有MOS PowerPoint國際證照，獨立開發醫護科普網站、剪輯衛教短片，具備健康教育推廣能力",
            str6: "完成紅十字基礎急救課程，掌握生命徵象觀察、輕傷包紮、突發不適應急處理能力",
            projTitle: "醫護相關學術專案｜程式與多媒體作品",
            tagWeb: "生物科普網站",
            proj1Name: "人體生理科普靜態網站",
            proj1Desc: "獨立使用HTML/CSS搭建，整理循環、呼吸、消化系統知識，作為中五生物期末專案，適合青少年衛生教育推廣。",
            viewLink: "點擊瀏覽完整網站",
            vidTitle: "科普短片作品",
            tagVideo: "人文科普影片",
            vid1Name: "澳門歷史文化科普短片",
            vid1Desc: "獨立拍攝、撰稿、Premiere剪輯，練習將專業資訊簡化通俗表達，訓練護理衛教口語表達邏輯。",
            ytLink: "前往YouTube觀看",
            tagChem: "化學科普影片",
            vid2Name: "化學基礎原理科普短片",
            vid2Desc: "梳理基礎化學反應、物質特性，鞏固護理必備化學基礎，訓練圖文資訊整合與通俗講解能力。",
            certTitle: "證書分類展示",
            tagIT: "國際電腦證照",
            cert1Desc: "可獨立製作衛生教育簡報、病患宣教視覺手冊素材。",
            tagExchange: "人文交流證書",
            cert2Name: "內地麗江文化研習證明",
            cert2Desc: "提升跨文化溝通、傾聽安撫能力，適應多元背景病患照護。",
            tagCommunity: "社區服務證明",
            cert3Name: "非物質文化遺產推廣服務證",
            cert3Desc: "累積面向大眾科普講解經驗，適合社區衛生宣教崗位。",
            tagUni: "大學體驗證明",
            cert4Name: "澳門大學體驗課程證明",
            cert4Desc: "提前適應大學自主學習模式，為護理學士課程做好準備。",
            eduTitle: "學歷背景",
            currentStudy: "就讀中學｜聖若瑟教區中學第五校 F5 理科班",
            eduDesc: "重點修讀生物、化學兩門護理核心先修科目，持續鞏固人體生理、基礎化學知識；預計2027年7月完成中學畢業，目標申請澳門本地護理相關學士課程。",
            expTitle: "個人綜合經歷",
            schoolExp: "校內領袖與團隊經歷",
            fourYr: "四年資歷",
            leaderRole: "班級領袖生",
            leaderDesc: "長期協助輔導低年級同學、處理團體突發狀況，訓練情緒觀察、衝突安撫、多人協調能力，完全對應病房護理溝通場景需求。",
            sportTeam: "校內多支運動隊成員",
            sportList: "籃球隊、排球隊、跳繩隊長期訓練",
            sportDesc: "維持穩定體能、耐力與團隊配合意識，適合護理崗長時間站立、輪班、跨團隊協作工作模式。",
            uniCamp: "大學體驗與暑期科學營",
            uniVisit: "護理相關院校開放日參觀",
            u1: "澳門理工大學 健康科學學院（護理專場）",
            u2: "鏡湖護理學院 課程模擬體驗",
            u3: "澳門大學 醫療相關體驗課",
            campPart: "暑期大學科學營參與 兩場大學營隊",
            twoCamp: "兩場大學營隊",
            c1: "澳門大學 生命科學科學營",
            c2: "澳門科技大學 基礎醫療科學營",
            campDesc: "透過實驗課鞏固生物、化學基礎，主動與護理系學長交流升學、臨床實習相關資訊。",
            volTitle: "醫護義工服務（核心加分經歷）",
            v1: "安老院定期探訪：陪伴獨居長者聊天、協助簡單起居、觀察情緒變化",
            v2: "社區衛生宣導活動：向居民講解基礎保健、輕傷護理常識",
            v3: "完成紅十字標準基礎急救訓練，掌握生命徵象量測、創傷包紮、突發不適應急流程",
            volDesc: "累積真實老年照護場景經驗，熟悉長者常見身體不適、孤獨焦慮情緒，具備護理生必備照護同理心與實務基礎。",
            skillMainTitle: "綜合專業能力（對應護理崗需求）",
            langTitle: "三語溝通能力｜澳門臨床必備",
            lang1: "粵語（本地病患母語溝通）",
            levelNative: "母語熟練",
            lang2: "普通話（內地訪澳居民溝通）",
            levelFluent: "流利對話",
            lang3: "英語（外籍病患、醫療術語閱讀）",
            levelBasic: "基礎醫療對話",
            officeTitle: "文書與衛教製作能力",
            dataSkill: "醫療數據分類、病患表格統計（病房登記輔助）",
            bioChemTitle: "護理理科基礎（升學核心門檻）",
            bioSkill: "人體生物、解剖基礎、生理運作機制（臨床先修）",
            chemSkill: "基礎化學、藥理常識、衛生防疫知識（藥物護理基礎）",
            firstAidSkill: "紅十字急救、創傷護理、生命徵象監測（病房應急）",
            mediaTitle: "多媒體科普製作（衛教加分技能）",
            mediaDetail: "完整軟件技能清單（護理場景運用）",
            m1: "文書處理：病患衛教手冊排版、病房數據Excel統計、健康講座PPT設計",
            m2: "程式工具：醫護問卷數據清洗分類、協助臨床資料歸檔",
            m3: "網頁開發：搭建免費科普平台，供居民查詢基礎保健資訊",
            m4: "影像製作：傷口護理、慢病管理資訊長圖、衛生科普短片拍攝後製",
            softSkillTitle: "護理核心軟實力（面試重點評分項）",
            softDesc: "高度匹配澳門公立/私立醫院註冊護士綜合招聘標準：",
            s1: "高同理心",
            s2: "情緒觀察與安撫",
            s3: "細心耐心",
            s4: "團隊協作配合",
            s5: "高壓環境抗壓",
            s6: "自主學習進修",
            s7: "高效溝通表達",
            s8: "突發狀況應變",
            s9: "長者照護適應力",
            hobbyTitle: "個人興趣與持續自學習慣",
            h1: "人體解剖專業書籍閱讀",
            h2: "長期運動維持體能",
            h3: "醫護人文與護理案例研讀",
            h4: "社區公益健康講座義務參與",
            h5: "線上醫護公開課自學",
            planTitle: "升學與長遠職業規劃（護理發展路線）",
            planShort: "短期目標（中五至中六）",
            p1: "鞏固生物、化學學業成績，持續拉高理科平均分",
            p2: "報讀高階急救課程，考取更高等級急救證照",
            p3: "每月不少於四次安老護理類義工，累積臨床照護實習經驗",
            p4: "持續參加大學暑期科學營，適應大學教學模式，主動與護理系在校生交流",
            planUni: "大學階段發展計劃",
            pu1: "完整修讀護理專業課程，認真完成醫院臨床實習，累積病房一線工作經驗",
            pu2: "運用多媒體技能製作社區健康宣導短片、衛生教育手冊",
            pu3: "持續進修考取各類護理相關專業證照，拓寬專業發展領域",
            planLong: "長遠職業發展",
            plText: "大學畢業取得澳門註冊護士執照，先於澳門公立或私立醫療機構從事臨床護理工作。後續依據臨床工作經驗，選擇專科護理方向深造進修，長期深耕澳門本地醫護行業，持續為澳門居民提供優質醫療照護服務。",
            contactTitle: "聯絡資訊",
            tagVolunteer: "安老義工",
            volImg1Title: "安老院義工活動",
            volImg1Desc: "探訪老人院，為長者表演魔術、派發禮物陪伴聊天，透過輕鬆互動舒緩長者孤獨情緒，累積老年情緒安撫照護經驗。",
            tagCommunityLocal: "社區兒童衛教",
            volImg2Title: "兒童環保科普活動",
            volImg2Desc: "面向低齡小朋友科普環保知識，練習用淺白簡單的語言傳遞專業資訊，鍛煉親和、通俗的衛教溝通方式。",
            tagOpenDay: "大學開放日",
            campImgNewTitle: "澳門理工大學護理科開放日",
            campImgNewDesc: "專程參加理工大學開放日，報名健康科學學院參觀護理相關科系，深入瞭解課程架構與臨床實習安排。"
        },
        en: {
            cvTitle: "Personal CV",
            cvSubtitle: "F5 Science Student | Target: Nursing Programme in Macau",
            phone: "Phone",
            email: "Email",
            locLabel: "Residence",
            schoolLabel: "School",
            targetLabel: "Study Goal",
            tab1: "Overview",
            tab2: "Projects & Certificates",
            tab3: "Nursing Related Experience",
            tab4: "Professional Skills",
            tab5: "Study & Career Plan",
            introTitle: "Self Introduction",
            introText: "I was born and raised in Macau, currently a Form 5 science student at Colégio Diocesano de São José 5, expecting to graduate in 2027. Since Form 3, I have set nursing as my long-term academic and career path. I have long cared for elderly family members and younger siblings at home, gaining experience in daily observation, emotional comfort and basic physical monitoring, with empathy and responsibility essential for nurses. Major subjects are Biology and Chemistry. I regularly join Red Cross elderly volunteer and first aid training, and master multimedia production to independently create community health education materials.",
            strengthTitle: "Core Advantages (Quantified Summary)",
            str1: "Solid science foundation with stable Biology & Chemistry grades matching nursing pre-requisites",
            str2: "Over 60 volunteer hours at Red Cross, with practical experience in elderly care, daily assistance and community health promotion",
            str3: "Trilingual communication: native Cantonese, fluent Mandarin, basic medical English for multi-cultural patients in Macau hospitals",
            str4: "Long-term training in multiple school sports teams, good stamina for shift work and long-hour clinical duties",
            str5: "MOS PowerPoint certified, capable of building medical science websites and editing health education videos for public outreach",
            str6: "Completed Red Cross basic first aid training: vital sign check, wound dressing and emergency response",
            projTitle: "Medical Related Academic Projects | Coding & Multimedia Works",
            tagWeb: "Biology Science Website",
            proj1Name: "Human Physiology Educational Static Website",
            proj1Desc: "Built with pure HTML/CSS, organized circulatory, respiratory and digestive system knowledge as Form 5 Biology final project for youth health education.",
            viewLink: "Click to view full website",
            vidTitle: "Educational Short Videos",
            tagVideo: "Cultural Education Video",
            vid1Name: "Macau History & Culture Educational Video",
            vid1Desc: "Self-shooting, script writing and Premiere editing; practice simplifying professional knowledge for public health communication.",
            ytLink: "Watch on YouTube",
            tagChem: "Chemistry Educational Video",
            vid2Name: "Basic Chemistry Principle Educational Video",
            vid2Desc: "Organize basic chemical reactions and properties to consolidate chemistry foundation required for nursing, practice graphic information integration.",
            certTitle: "Certificate Gallery",
            tagIT: "International IT Certificate",
            cert1Desc: "Produce health education slides and visual handouts for patient teaching independently.",
            tagExchange: "Cultural Exchange Certificate",
            cert2Name: "Lijiang Cultural Study Certificate",
            cert2Desc: "Improve cross-cultural communication and comforting skills for patients of diverse backgrounds.",
            tagCommunity: "Community Service Certificate",
            cert3Name: "Intangible Cultural Heritage Promotion Certificate",
            cert3Desc: "Experience explaining professional knowledge to public, suitable for community health outreach roles.",
            tagUni: "University Experience Certificate",
            cert4Name: "University of Macau Summer Camp Certificate",
            cert4Desc: "Adapt to university self-study mode in advance to prepare for nursing bachelor courses.",
            eduTitle: "Education Background",
            currentStudy: "Current School | Colégio Diocesano de São José 5 Form 5 Science Class",
            eduDesc: "Focus on Biology and Chemistry, core pre-nursing subjects to strengthen human physiology and basic chemistry knowledge; plan to apply for local nursing bachelor programs after graduation in July 2027.",
            expTitle: "Comprehensive Personal Experience",
            schoolExp: "Student Leadership & Team Experience",
            fourYr: "4 Years",
            leaderRole: "Class Prefect",
            leaderDesc: "Assist junior students and handle group emergencies; trained in emotion observation, conflict mediation and multi-person coordination matching ward communication demands.",
            sportTeam: "Member of Multiple School Sports Teams",
            sportList: "Long-term training: Basketball, Volleyball, Skipping Rope",
            sportDesc: "Stable physical strength, endurance and teamwork for long shifts and cross-department hospital collaboration.",
            uniCamp: "University Open Days & Summer Science Camps",
            uniVisit: "Campus Tour of Nursing-related Institutes",
            u1: "University of Macau, Faculty of Health Sciences (Nursing Session)",
            u2: "Kiang Wu Nursing College Course Simulation Experience",
            u3: "University of Macau General Medical Experience Workshop",
            campPart: "Participated in 2 University Science Summer Camps",
            twoCamp: "2 Camps",
            c1: "University of Macau Life Science Camp",
            c2: "Macau University of Science and Technology Basic Medical Camp",
            campDesc: "Consolidate Biology & Chemistry via lab sessions, communicate with nursing undergraduates about admission and clinical internship.",
            volTitle: "Medical Volunteer Service (Key Extra-curricular)",
            v1: "Regular elderly home visits: chat with seniors, assist daily routines, monitor mood changes",
            v2: "Community health promotion: teach residents basic healthcare and minor wound care",
            v3: "Certified Red Cross Basic First Aid: vital sign measurement, trauma dressing and emergency response workflow",
            volDesc: "Real elderly care experience, familiar with common elderly discomfort and loneliness; build essential empathy and practical foundation for nursing students.",
            skillMainTitle: "Comprehensive Professional Skills (Matching Nursing Job Requirements)",
            langTitle: "Trilingual Communication | Essential for Macau Clinical Work",
            lang1: "Cantonese (Native for local patients)",
            levelNative: "Native Proficiency",
            lang2: "Mandarin (For mainland visitors)",
            levelFluent: "Fluent Conversation",
            lang3: "English (Foreign patients & medical terminology)",
            levelBasic: "Basic Medical Conversation",
            officeTitle: "Document & Health Education Production Skills",
            dataSkill: "Medical data classification & patient form statistics (ward record support)",
            bioChemTitle: "Nursing Science Foundation (Core Admission Requirement)",
            bioSkill: "Human Biology, Anatomy Basics, Physiological Mechanism (Pre-clinical)",
            chemSkill: "Basic Chemistry, Pharmacology Basics, Hygiene & Epidemic Prevention (Medication Care)",
            firstAidSkill: "Red Cross First Aid, Wound Care, Vital Sign Monitoring (Ward Emergency)",
            mediaTitle: "Multimedia Educational Production (Advantage for Health Promotion)",
            mediaDetail: "Full Software Skill List (Nursing Application Scenarios)",
            m1: "Document: Patient education handout layout, ward data Excel statistics, health lecture PPT design",
            m2: "Coding: Medical questionnaire data cleaning & classification, clinical file archiving assistance",
            m3: "Web Dev: Build free educational website for public health reference",
            m4: "Video Design: Wound care & chronic disease infographics, health education video shooting & editing",
            softSkillTitle: "Core Soft Skills (Key Interview Criteria)",
            softDesc: "Fully match recruitment standards for registered nurses in Macau public & private hospitals:",
            s1: "Strong Empathy",
            s2: "Emotion Observation & Comforting",
            s3: "Careful & Patient",
            s4: "Team Cooperation",
            s5: "Work Under High Pressure",
            s6: "Self-motivated Learning",
            s7: "Efficient Communication",
            s8: "Emergency Response",
            s9: "Elderly Care Adaptability",
            hobbyTitle: "Personal Hobbies & Continuous Self-learning",
            h1: "Read Human Anatomy Professional Books",
            h2: "Regular Exercise to Maintain Fitness",
            h3: "Study Medical Humanities & Nursing Case Literature",
            h4: "Volunteer at Community Public Health Lectures",
            h5: "Self-study Online Medical Open Courses",
            planTitle: "Short & Long Term Study & Career Roadmap (Nursing Track)",
            planShort: "Short-term Goals (F5 – F6)",
            p1: "Improve Biology & Chemistry grades to lift overall science average",
            p2: "Attend advanced first aid courses to obtain higher-level certification",
            p3: "Join elderly care volunteer work at least four times monthly to accumulate clinical practice experience",
            p4: "Continue joining university summer camps, adapt to tertiary teaching and communicate with nursing students",
            planUni: "Undergraduate Development Plan",
            pu1: "Complete all nursing courses and hospital clinical internships to gain frontline ward experience",
            pu2: "Use multimedia skills to produce community health promotion videos & handouts",
            pu3: "Obtain additional nursing professional certifications to expand career options",
            planLong: "Long-term Career Development",
            plText: "Obtain Macau Registered Nurse License after graduation, start clinical nursing work in Macau public or private medical institutions. Later pursue advanced specialized nursing training based on clinical experience, devote long-term to Macau healthcare industry and provide quality medical service for local residents.",
            contactTitle: "Contact Information",
            tagVolunteer: "Elderly Volunteer",
            volImg1Title: "Nursing Home Volunteer Activity",
            volImg1Desc: "Visited elderly care home, performed magic shows and handed out gifts to accompany seniors. Relieved elderly loneliness through relaxed interaction and gained practical experience comforting elderly emotions.",
            tagCommunityLocal: "Children Community Education",
            volImg2Title: "Kids Environmental Education Workshop",
            volImg2Desc: "Taught environmental protection knowledge to young children, practiced conveying professional information in simple and friendly language to improve public health communication skills.",
            tagOpenDay: "University Open Day",
            campImgNewTitle: "MPU Nursing Open Day",
            campImgNewDesc: "Attended Macao Polytechnic University Open Day, signed up for Faculty of Health Sciences tour to learn nursing curriculum and clinical internship arrangements."
        }
    };

    const tabList = ["tab-1", "tab-2", "tab-3", "tab-4", "tab-5"];
    let activeTabIndex = 0;
    let currentLang = localStorage.getItem("cv-lang") || "zh";

    // DOM快取
    const $ = {
        html: document.documentElement,
        langBtn: document.getElementById("langToggle"),
        themeBtn: document.getElementById("themeToggle"),
        loader: document.querySelector(".loader-wrap"),
        progress: document.querySelector(".scroll-progress"),
        prevBtn: document.getElementById("prevPage"),
        nextBtn: document.getElementById("nextPage"),
        backTop: document.getElementById("backTop"),
        printBtn: document.getElementById("printBtn"),
        lightbox: document.getElementById("lightbox"),
        lightImg: document.getElementById("lightboxImg"),
        lightClose: document.querySelector(".lightbox-close"),
        tabBtns: document.querySelectorAll(".tab-btn"),
        tabContents: document.querySelectorAll(".tab-content"),
        collapseBlocks: document.querySelectorAll(".collapse-head"),
        navDots: document.querySelectorAll(".nav-item"),
        sections: document.querySelectorAll("section"),
        skillAreas: document.querySelectorAll("#ability"),
        fadeItems: document.querySelectorAll(".scroll-animate"),
        previewImages: document.querySelectorAll(".avatar, .gallery-card img"),
        rippleTargets: document.querySelectorAll('.tab-btn, .fixed-btn, .theme-toggle, .lang-toggle, .page-btn')
    };

    // 雙語切換渲染
    function renderLang(lang) {
        currentLang = lang;
        localStorage.setItem("cv-lang", lang);
        $.html.lang = lang === "zh" ? "zh-HK" : "en";
        $.langBtn.textContent = lang === "zh" ? "EN / 中文" : "中文 / EN";
        document.querySelectorAll("[data-i18n]").forEach(el => {
            const key = el.dataset.i18n;
            if (i18nData[lang][key]) el.textContent = i18nData[lang][key];
        });
    }
    $.langBtn.addEventListener("click", () => {
        renderLang(currentLang === "zh" ? "en" : "zh");
    });
    renderLang(currentLang);

    // 深色模式
    const savedTheme = localStorage.getItem("cv-theme");
    if (savedTheme === "dark") {
        $.html.setAttribute("data-theme", "dark");
        $.themeBtn.textContent = "☀";
    }
    $.themeBtn.addEventListener("click", () => {
        const isDark = $.html.hasAttribute("data-theme");
        if (isDark) {
            $.html.removeAttribute("data-theme");
            localStorage.setItem("cv-theme", "light");
            $.themeBtn.textContent = "🌙";
        } else {
            $.html.setAttribute("data-theme", "dark");
            localStorage.setItem("cv-theme", "dark");
            $.themeBtn.textContent = "☀";
        }
    });

    // 頁面載入完隱藏loading
    window.addEventListener("load", () => $.loader.classList.add("hide"));

    // 滾動進度條
    window.addEventListener("scroll", () => {
        const totalHeight = document.body.scrollHeight - window.innerHeight;
        const scrollY = window.scrollY;
        const percent = (scrollY / totalHeight) * 100;
        $.progress.style.width = percent + "%";
    });

    // 點擊水漣漪
    function createRipple(e) {
        const target = e.currentTarget;
        const rect = target.getBoundingClientRect();
        const ripple = document.createElement("span");
        ripple.className = "ripple";
        ripple.style.left = (e.clientX - rect.left) + "px";
        ripple.style.top = (e.clientY - rect.top) + "px";
        target.appendChild(ripple);
        setTimeout(() => ripple.remove(), 500);
    }
    $.rippleTargets.forEach(el => el.addEventListener("click", createRipple));

    // Tab切換
    function changeTab(index) {
        activeTabIndex = index;
        const targetId = tabList[index];
        $.tabBtns.forEach(btn => btn.classList.remove("active"));
        $.tabBtns[index].classList.add("active");
        $.tabContents.forEach(content => content.classList.remove("show"));
        document.getElementById(targetId).classList.add("show");
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
    $.tabBtns.forEach((btn, idx) => btn.addEventListener("click", () => changeTab(idx)));

    // 左右翻頁
    $.prevBtn.addEventListener("click", () => {
        if (activeTabIndex > 0) changeTab(activeTabIndex - 1);
    });
    $.nextBtn.addEventListener("click", () => {
        if (activeTabIndex < tabList.length - 1) changeTab(activeTabIndex + 1);
    });

    // 已完全移除折疊展開收合程式碼，徹底解決標題覆蓋消失bug

    // 返回頂部
    $.backTop.addEventListener("click", e => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // 列印
    $.printBtn.addEventListener("click", () => window.print());

    // 右側導航點跟滾動高亮
    window.addEventListener("scroll", () => {
        let currentSectionId = "";
        $.sections.forEach(sec => {
            const offsetTop = sec.offsetTop;
            if (window.scrollY >= offsetTop - 260) currentSectionId = sec.id;
        });
        $.navDots.forEach(dot => {
            dot.classList.remove("active");
            if (dot.getAttribute("href") === "#" + currentSectionId) dot.classList.add("active");
        });
    });

    // 技能條滾入動畫
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.querySelectorAll(".bar-fill").forEach(bar => {
                    bar.style.width = bar.style.width;
                });
            }
        });
    }, { threshold: 0.22 });
    $.skillAreas.forEach(block => skillObserver.observe(block));

    // 區塊淡入
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                scrollObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    $.fadeItems.forEach(el => scrollObserver.observe(el));

    // 大圖燈箱預覽
    $.previewImages.forEach(img => {
        img.addEventListener("click", () => {
            const src = img.dataset.img || img.src;
            $.lightImg.src = src;
            $.lightbox.classList.add("show");
        });
    });
    $.lightClose.addEventListener("click", () => $.lightbox.classList.remove("show"));
    $.lightbox.addEventListener("click", e => {
        if (e.target === $.lightbox) $.lightbox.classList.remove("show");
    });

})();