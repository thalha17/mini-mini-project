
        // =================================================================
        // == 1. MULTILINGUAL DATA & UI STRINGS
        // =================================================================

        let currentLang = 'en';

        // --- UI Translations ---
        // I have now added translations for the modal/chatbot responses
        const uiStrings = {
            en: {
                searchPlaceholder: "Search for first aid procedures...",
                categories: {
                    all: "All", breathing: "Breathing", bleeding: "Bleeding", burns: "Burns",
                    fractures: "Fractures", cardiac: "Cardiac", poisoning: "Poisoning",
                    ElectricShock: "ElectricShock", Drowning: "Drowning", Cold: "Cold",
                    injury: "Injury", environmental: "Environmental", medical: "Medical", bites: "Bites"
                },
                emergencyBtn: "📞 Emergency Numbers",
                askAIBtn: "💬 Ask AI",
                chatHeader: "🤖 First Aid Assistant",
                chatInputPlaceholder: "Ask about first aid...",
                welcome: "Hello! I'm your First Aid Assistant. I can help you with emergency procedures, symptoms, and first aid guidance. What would you like to know?",
                typing: "🤖 Typing...",
                modalSteps: "🩺 Steps:",
                modalWarning: "⚠️ Warning:",
                modalNote: "📝 Note:",
                modalPrevention: "💡 Prevention:",
                chatCallHelp: "📞 When to Call for Help:",
                chatCallHelpCondition: "If condition worsens or victim becomes unconscious.",
                quickQuestions: [
                    { q: "How to perform CPR?", text: "CPR steps" },
                    { q: "What to do for burns?", text: "Burns treatment" },
                    { q: "Heart attack signs", text: "Heart attack" },
                    { q: "Choking emergency", text: "Choking help" }
                ],
                generalTips: [
                    "💡 Tip: Burns — cool with water for 20 minutes, never use ice.",
                    "💡 Tip: Save emergency numbers like 112 and 108 in your phone.",
                    "💡 Tip: Learn basic CPR — it can save a life!",
                    "💡 Tip: Wash hands before treating any wound."
                ],
                followUp: "If the situation changes (like a child or unconscious person), stay calm, ensure safety, and call emergency help immediately. Would you like me to explain step-by-step for that case?",
                medicine: "💊 For minor pain use Paracetamol or Ibuprofen (if not allergic). Avoid self-medication for serious injuries — always consult a doctor.",
                prevention: "✅ Prevention Tips:\n• Keep first aid kit ready\n• Use seat belts & helmets\n• Stay hydrated\n• Learn CPR & emergency contacts.",
                greeting: "👋 Hello there! Ask me anything about first aid — burns, bleeding, CPR, fractures, etc.",
                thanks: "😊 You're welcome! Stay safe and prepared for emergencies.",
            },
            hi: {
                searchPlaceholder: "प्राथमिक चिकित्सा प्रक्रियाओं की खोज करें...",
                categories: {
                    all: "सभी", breathing: "साँस", bleeding: "रक्तस्राव", burns: "जलना",
                    fractures: "फ्रैक्चर", cardiac: "हृदय", poisoning: "विषाक्तता",
                    ElectricShock: "बिजली का झटका", Drowning: "डूबना", Cold: "सर्दी",
                    injury: "चोट", environmental: "पर्यावरणीय", medical: "चिकित्सा", bites: "काटना"
                },
                emergencyBtn: "📞 आपातकालीन नंबर",
                askAIBtn: "💬 AI से पूछें",
                chatHeader: "🤖 प्राथमिक चिकित्सा सहायक",
                chatInputPlaceholder: "प्राथमिक चिकित्सा के बारे में पूछें...",
                welcome: "नमस्ते! मैं आपका प्राथमिक चिकित्सा सहायक हूँ। मैं आपातकालीन प्रक्रियाओं, लक्षणों और प्राथमिक चिकित्सा मार्गदर्शन में आपकी सहायता कर सकता हूँ। आप क्या जानना चाहेंगे?",
                typing: "🤖 टाइप कर रहा है...",
                modalSteps: "🩺 चरण:",
                modalWarning: "⚠️ चेतावनी:",
                modalNote: "📝 ध्यान दें:",
                modalPrevention: "💡 रोकथाम:",
                chatCallHelp: "📞 मदद के लिए कब कॉल करें:",
                chatCallHelpCondition: "यदि स्थिति बिगड़ती है या पीड़ित बेहोश हो जाता है।",
                quickQuestions: [
                    { q: "सीपीआर कैसे करें?", text: "सीपीआर के चरण" },
                    { q: "जलने पर क्या करें?", text: "जलने का इलाज" },
                    { q: "दिल का दौरा", text: "दिल का दौरा" },
                    { q: "दम घुटना", text: "दम घुटना" }
                ],
                generalTips: [
                    "💡 सुझाव: जलने पर 20 मिनट तक ठंडे पानी से धोएं, कभी बर्फ का इस्तेमाल न करें।",
                    "💡 सुझाव: 112 और 108 जैसे आपातकालीन नंबर अपने फोन में सेव करें।",
                    "💡 सुझाव: बेसिक सीपीआर सीखें - यह जान बचा सकता है!"
                ],
                followUp: "यदि स्थिति बदलती है (जैसे कोई बच्चा या बेहोश व्यक्ति), तो शांत रहें, सुरक्षा सुनिश्चित करें और तुरंत आपातकालीन सहायता बुलाएँ।",
                medicine: "💊 मामूली दर्द के लिए पैरासिटामोल या इबुप्रोफेन (यदि एलर्जी नहीं है) का उपयोग करें। गंभीर चोटों के लिए स्व-दवा से बचें - हमेशा डॉक्टर से परामर्श लें।",
                prevention: "✅ बचाव के उपाय:\n• फर्स्ट एड किट तैयार रखें\n• सीट बेल्ट और हेलमेट का प्रयोग करें\n• हाइड्रेटेड रहें\n• सीपीआर और आपातकालीन संपर्क सीखें।",
                greeting: "👋 नमस्ते! मुझसे प्राथमिक चिकित्सा के बारे में कुछ भी पूछें - जलना, रक्तस्राव, सीपीआर, फ्रैक्चर, आदि।",
                thanks: "😊 आपका स्वागत है! सुरक्षित रहें और आपात स्थिति के लिए तैयार रहें।",
            },
            kn: {
                searchPlaceholder: "ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಕಾರ್ಯವಿಧಾನಗಳಿಗಾಗಿ ಹುಡುಕಿ...",
                categories: {
                    all: "ಎಲ್ಲಾ", breathing: "ಉಸಿರಾಟ", bleeding: "ರಕ್ತಸ್ರಾವ", burns: "ಸುಟ್ಟ ಗಾಯಗಳು",
                    fractures: "ಮುರಿತಗಳು", cardiac: "ಹೃದಯ", poisoning: "ವಿಷ",
                    ElectricShock: "ವಿದ್ಯುತ್ ಆಘಾತ", Drowning: "ಮುಳುಗುವಿಕೆ", Cold: "ಶೀತ",
                    injury: "ಗಾಯ", environmental: "ಪರಿಸರ", medical: "ವೈದ್ಯಕೀಯ", bites: "ಕಡಿತಗಳು"
                },
                emergencyBtn: "📞 ತುರ್ತು ಸಂಖ್ಯೆಗಳು",
                askAIBtn: "💬 AI ಕೇಳಿ",
                chatHeader: "🤖 ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಸಹಾಯಕ",
                chatInputPlaceholder: "ಪ್ರಥಮ ಚಿಕಿತ್ಸೆ ಬಗ್ಗೆ ಕೇಳಿ...",
                welcome: "ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಸಹಾಯಕ. ತುರ್ತು ಕಾರ್ಯವಿಧಾನಗಳು, ರೋಗಲಕ್ಷಣಗಳು ಮತ್ತು ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಮಾರ್ಗದರ್ಶನದಲ್ಲಿ ನಾನು ನಿಮಗೆ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ. ನೀವು ಏನು ತಿಳಿಯಲು ಬಯಸುತ್ತೀರಿ?",
                typing: "🤖 ಟೈಪ್ ಮಾಡಲಾಗುತ್ತಿದೆ...",
                modalSteps: "🩺 ಹಂತಗಳು:",
                modalWarning: "⚠️ ಎಚ್ಚರಿಕೆ:",
                modalNote: "📝 ಗಮನಿಸಿ:",
                modalPrevention: "💡 ತಡೆಗಟ್ಟುವಿಕೆ:",
                chatCallHelp: "📞 ಸಹಾಯಕ್ಕಾಗಿ ಯಾವಾಗ ಕರೆ ಮಾಡಬೇಕು:",
                chatCallHelpCondition: "ಸ್ಥಿತಿ ಹದಗೆಟ್ಟರೆ ಅಥವಾ ಸಂತ್ರಸ್ತರು ಪ್ರಜ್ಞಾಹೀನರಾದರೆ.",
                quickQuestions: [
                    { q: "ಸಿಪಿಆರ್ ಮಾಡುವುದು ಹೇಗೆ?", text: "ಸಿಪಿಆರ್ ಹಂತಗಳು" },
                    { q: "ಸುಟ್ಟ ಗಾಯಗಳಿಗೆ ಏನು ಮಾಡಬೇಕು?", text: "ಸುಟ್ಟ ಗಾಯಗಳ ಚಿಕಿತ್ಸೆ" },
                    { q: "ಹೃದಯಾಘಾತ", text: "ಹೃದಯಾಘಾತ" },
                    { q: "ಉಸಿರುಗಟ್ಟುವಿಕೆ", text: "ಉಸಿರುಗಟ್ಟುವಿಕೆ" }
                ],
                generalTips: [
                    "💡 ಸಲಹೆ: ಸುಟ್ಟ ಗಾಯಗಳನ್ನು 20 ನಿಮಿಷಗಳ ಕಾಲ ತಂಪಾದ ನೀರಿನಿಂದ ತೊಳೆಯಿರಿ, ಎಂದಿಗೂ ಐಸ್ ಬಳಸಬೇಡಿ.",
                    "💡 ಸಲಹೆ: 112 ಮತ್ತು 108 ನಂತಹ ತುರ್ತು ಸಂಖ್ಯೆಗಳನ್ನು ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲಿ ಉಳಿಸಿ.",
                    "💡 ಸಲಹೆ: ಮೂಲಭೂತ ಸಿಪಿಆರ್ ಕಲಿಯಿರಿ - ಇದು ಜೀವ ಉಳಿಸಬಹುದು!"
                ],
                followUp: "ಪರಿಸ್ಥಿತಿ ಬದಲಾದರೆ (ಮಗು ಅಥವಾ ಪ್ರಜ್ಞಾಹೀನ ವ್ಯಕ್ತಿಯಂತೆ), ಶಾಂತವಾಗಿರಿ, ಸುರಕ್ಷತೆಯನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ ಮತ್ತು ತಕ್ಷಣವೇ ತುರ್ತು ಸಹಾಯಕ್ಕೆ ಕರೆ ಮಾಡಿ.",
                medicine: "💊 ಸಣ್ಣ ನೋವಿಗೆ ಪ್ಯಾರಸಿಟಮಾಲ್ ಅಥವಾ ಐಬುಪ್ರೊಫೇನ್ (ಅಲರ್ಜಿ ಇಲ್ಲದಿದ್ದರೆ) ಬಳಸಿ. ಗಂಭೀರ ಗಾಯಗಳಿಗೆ ಸ್ವಯಂ-ಔಷಧಿಗಳನ್ನು ತಪ್ಪಿಸಿ - ಯಾವಾಗಲೂ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
                prevention: "✅ ತಡೆಗಟ್ಟುವಿಕೆ ಸಲಹೆಗಳು:\n• ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಕಿಟ್ ಸಿದ್ಧವಾಗಿಡಿ\n• ಸೀಟ್ ಬೆಲ್ಟ್ ಮತ್ತು ಹೆಲ್ಮೆಟ್ ಬಳಸಿ\n• ಹೈಡ್ರೀಕರಿಸಿದ ಸ್ಥಿತಿಯಲ್ಲಿರಿ\n• ಸಿಪಿಆರ್ ಮತ್ತು ತುರ್ತು ಸಂಪರ್ಕಗಳನ್ನು ಕಲಿಯಿರಿ.",
                greeting: "👋 ನಮಸ್ಕಾರ! ಪ್ರಥಮ ಚಿಕಿತ್ಸೆಯ ಬಗ್ಗೆ ನನ್ನನ್ನು ಏನು ಬೇಕಾದರೂ ಕೇಳಿ - ಸುಟ್ಟಗಾಯಗಳು, ರಕ್ತಸ್ರಾವ, ಸಿಪಿಆರ್, ಮುರಿತಗಳು, ಇತ್ಯಾದಿ.",
                thanks: "😊 ನಿಮಗೆ ಸ್ವಾಗತ! ಸುರಕ್ಷಿತವಾಗಿರಿ ಮತ್ತು ತುರ್ತು ಪರಿಸ್ಥಿತಿಗಳಿಗೆ ಸಿದ್ಧರಾಗಿರಿ.",
            },
            ta: {
                searchPlaceholder: "முதலுதவி நடைமுறைகளைத் தேடுங்கள்...",
                categories: {
                    all: "அனைத்தும்", breathing: "சுவாசம்", bleeding: "இரத்தப்போக்கு", burns: "தீக்காயங்கள்",
                    fractures: "எலும்பு முறிவுகள்", cardiac: "இதயம்", poisoning: "விஷம்",
                    ElectricShock: "மின்சார அதிர்ச்சி", Drowning: "நீரில் மூழ்குதல்", Cold: "குளிர்",
                    injury: "காயம்", environmental: "சுற்றுச்சூழல்", medical: "மருத்துவம்", bites: "கடி"
                },
                emergencyBtn: "📞 அவசர எண்கள்",
                askAIBtn: "💬 AIயிடம் கேளுங்கள்",
                chatHeader: "🤖 முதலுதவி உதவியாளர்",
                chatInputPlaceholder: "முதலுதவி பற்றி கேளுங்கள்...",
                welcome: "வணக்கம்! நான் உங்கள் முதலுதவி உதவியாளர். அவசரகால நடைமுறைகள், அறிகுறிகள் மற்றும் முதலுதவி வழிகாட்டுதல்களில் நான் உங்களுக்கு உதவ முடியும். நீங்கள் என்ன தெரிந்து கொள்ள விரும்புகிறீர்கள்?",
                typing: "🤖 தட்டச்சு செய்கிறது...",
                modalSteps: "🩺 படிகள்:",
                modalWarning: "⚠️ எச்சரிக்கை:",
                modalNote: "📝 குறிப்பு:",
                modalPrevention: "💡 தடுப்பு:",
                chatCallHelp: "📞 உதவிக்கு எப்போது அழைக்க வேண்டும்:",
                chatCallHelpCondition: "நிலைமை மோசமடைந்தால் அல்லது பாதிக்கப்பட்டவர் சுயநினைவை இழந்தால்.",
                quickQuestions: [
                    { q: "சிபிஆர் செய்வது எப்படி?", text: "சிபிஆர் படிகள்" },
                    { q: "தீக்காயங்களுக்கு என்ன செய்வது?", text: "தீக்காய சிகிச்சை" },
                    { q: "மாரடைப்பு", text: "மாரடைப்பு" },
                    { q: "மூச்சுத் திணறல்", text: "மூச்சுத் திணறல்" }
                ],
                generalTips: [
                    "💡 குறிப்பு: தீக்காயங்களை 20 நிமிடங்களுக்கு குளிர்ந்த நீரில் குளிர்விக்கவும், ஐஸ் பயன்படுத்த வேண்டாம்.",
                    "💡 குறிப்பு: 112 மற்றும் 108 போன்ற அவசர எண்களை உங்கள் தொலைபேசியில் சேமிக்கவும்.",
                    "💡 குறிப்பு: அடிப்படை சிபிஆர் கற்றுக்கொள்ளுங்கள் - அது ஒரு உயிரைக் காப்பாற்றும்!"
                ],
                followUp: "நிலைமை மாறினால் (குழந்தை அல்லது மயக்கமடைந்த நபர் போன்றவை), அமைதியாக இருங்கள், பாதுகாப்பை உறுதிசெய்து, உடனடியாக அவசர உதவியை அழைக்கவும்.",
                medicine: "💊 சிறிய வலிக்கு பாராசிட்டமால் அல்லது இப்யூபுரூஃபன் (ஒவ்வாமை இல்லையென்றால்) பயன்படுத்தவும். கடுமையான காயங்களுக்கு சுயமாக மருந்து உட்கொள்வதைத் தவிர்க்கவும் - எப்போதும் மருத்துவரை அணுகவும்.",
                prevention: "✅ தடுப்பு குறிப்புகள்:\n• முதலுதவி பெட்டியை தயாராக வைத்திருங்கள்\n• சீட் பெல்ட் & ஹெல்மெட் பயன்படுத்தவும்\n• நீரேற்றத்துடன் இருங்கள்\n• சிபிஆர் & அவசர தொடர்புகளை அறியவும்.",
                greeting: "👋 வணக்கம்! முதலுதவி பற்றி என்னிடம் எதுவும் கேளுங்கள் - தீக்காயங்கள், இரத்தப்போக்கு, சிபிஆர், எலும்பு முறிவுகள் போன்றவை.",
                thanks: "😊 வரவேற்கிறோம்! பாதுகாப்பாக இருங்கள் மற்றும் அவசரநிலைகளுக்குத் தயாராக இருங்கள்.",
            },
            ml: {
                searchPlaceholder: "പ്രഥമശുശ്രൂഷാ നടപടികൾക്കായി തിരയുക...",
                categories: {
                    all: "എല്ലാം", breathing: "ശ്വാസം", bleeding: "രക്തസ്രാവം", burns: "പൊള്ളൽ",
                    fractures: "ഒടിവുകൾ", cardiac: "ഹൃദയം", poisoning: "വിഷബാധ",
                    ElectricShock: "വൈദ്യുതാഘാതം", Drowning: "മുങ്ങിമരണം", Cold: "തണുപ്പ്",
                    injury: "പരിക്ക്", environmental: "പാരിസ്ഥിതികം", medical: "മെഡിക്കൽ", bites: "കടി"
                },
                emergencyBtn: "📞 എമർജൻസി നമ്പറുകൾ",
                askAIBtn: "💬 AI-യോട് ചോദിക്കൂ",
                chatHeader: "🤖 പ്രഥമശുശ്രൂഷാ സഹായി",
                chatInputPlaceholder: "പ്രഥമശുശ്രൂഷയെക്കുറിച്ച് ചോദിക്കൂ...",
                welcome: "ഹലോ! ഞാൻ നിങ്ങളുടെ പ്രഥമശുശ്രൂഷാ സഹായിയാണ്. അടിയന്തര നടപടിക്രമങ്ങൾ, ലക്ഷണങ്ങൾ, പ്രഥമശുശ്രൂഷാ മാർഗ്ഗനിർദ്ദേശം എന്നിവയിൽ എനിക്ക് നിങ്ങളെ സഹായിക്കാൻ കഴിയും. നിങ്ങൾ എന്താണ് അറിയാൻ ആഗ്രഹിക്കുന്നത്?",
                typing: "🤖 ടൈപ്പ് ചെയ്യുന്നു...",
                modalSteps: "🩺 ഘട്ടങ്ങൾ:",
                modalWarning: "⚠️ മുന്നറിയിപ്പ്:",
                modalNote: "📝 കുറിപ്പ്:",
                modalPrevention: "💡 പ്രതിരോധം:",
                chatCallHelp: "📞 എപ്പോഴാണ് സഹായത്തിനായി വിളിക്കേണ്ടത്:",
                chatCallHelpCondition: "അവസ്ഥ വഷളാവുകയോ ഇര അബോധാവസ്ഥയിലാവുകയോ ചെയ്താൽ.",
                quickQuestions: [
                    { q: "സിപിആർ എങ്ങനെ?", text: "സിപിആർ ഘട്ടങ്ങൾ" },
                    { q: "പൊള്ളലേറ്റാൽ എന്തുചെയ്യണം?", text: "പൊള്ളൽ ചികിത്സ" },
                    { q: "ഹൃദയാഘാതം", text: "ഹൃദയാഘാതം" },
                    { q: "ശ്വാസം മുട്ടൽ", text: "ശ്വാസം മുട്ടൽ" }
                ],
                generalTips: [
                    "💡 ഉപദേശം: പൊള്ളലേറ്റാൽ 20 മിനിറ്റ് തണുത്ത വെള്ളത്തിൽ കഴുകുക, ഐസ് ഉപയോഗിക്കരുത്.",
                    "💡 ഉപദേശം: 112, 108 തുടങ്ങിയ എമർജൻസി നമ്പറുകൾ ഫോണിൽ സേവ് ചെയ്യുക.",
                    "💡 ഉപദേശം: അടിസ്ഥാന സി‌പി‌ആർ പഠിക്കുക - അതിന് ഒരു ജീവൻ രക്ഷിക്കാൻ കഴിയും!"
                ],
                followUp: "സാഹചര്യം മാറുകയാണെങ്കിൽ (കുട്ടിയോ അബോധാവസ്ഥയിലായ ആളോ പോലെ), ശാന്തത പാലിക്കുക, സുരക്ഷ ഉറപ്പാക്കുക, ഉടൻ അടിയന്തര സഹായം തേടുക.",
                medicine: "💊 ചെറിയ വേദനയ്ക്ക് പാരസെറ്റമോൾ അല്ലെങ്കിൽ ഇബുപ്രോഫെൻ (അലർജിയില്ലെങ്കിൽ) ഉപയോഗിക്കുക. ഗുരുതരമായ പരിക്കുകൾക്ക് സ്വയം ചികിത്സ ഒഴിവാക്കുക - എല്ലായ്പ്പോഴും ഒരു ഡോക്ടറെ സമീപിക്കുക.",
                prevention: "✅ പ്രതിരോധ നുറുങ്ങുകൾ:\n• പ്രഥമശുശ്രൂഷാ കിറ്റ് തയ്യാറാക്കി വെക്കുക\n• സീറ്റ് ബെൽറ്റും ഹെൽമെറ്റും ഉപയോഗിക്കുക\n• ജലാംശം നിലനിർത്തുക\n• സി‌പി‌ആറും അടിയന്തര കോൺടാക്റ്റുകളും പഠിക്കുക.",
                greeting: "👋 ഹലോ! പ്രഥമശുശ്രൂഷയെക്കുറിച്ച് എന്നോട് എന്തും ചോദിക്കൂ - പൊള്ളൽ, രക്തസ്രാവം, സി‌പി‌ആർ, ഒടിവുകൾ തുടങ്ങിയവ.",
                thanks: "😊 സ്വാഗതം! സുരക്ഷിതരായിരിക്കുക, അടിയന്തര സാഹചര്യങ്ങൾക്കായി തയ്യാറെടുക്കുക.",
            }
        };

        // --- English Emergency Data ---
        // This is the COMPLETE list of 60 items
        const emergencies_en = [
            // ... (PASTE ALL 60 of your original English emergency objects here) ...
            // (I am omitting them for brevity, but they are in your previous code)
            {
                id: 1,
                title: "CPR (Cardiac Arrest)",
                icon: "❤️",
                category: "cardiac",
                description: "Life-saving technique for cardiac arrest",
                steps: [
                    "Ensure the scene is safe for you and the victim",
                    "Check for responsiveness by tapping shoulders and shouting",
                    "Call emergency services (911/112) immediately",
                    "Place victim on firm, flat surface on their back",
                    "Tilt head back, lift chin to open airway",
                    "Place heel of one hand on center of chest, other hand on top",
                    "Push hard and fast at least 2 inches deep",
                    "Perform 30 compressions at 100-120 per minute",
                    "Give 2 rescue breaths if trained",
                    "Continue cycles of 30 compressions and 2 breaths until help arrives"
                ],
                warning: "Do not perform CPR on conscious person. If untrained, provide chest compressions only.",
                note: "Remember: Push hard, push fast, don't stop!"
            },
            {
                id: 2,
                title: "Choking (Heimlich Maneuver)",
                icon: "🤐",
                category: "breathing",
                description: "Help for someone who is choking",
                steps: [
                    "Ask 'Are you choking?' If they can't speak or cough, act immediately",
                    "Stand behind the person",
                    "Make a fist with one hand, place it just above navel",
                    "Grasp fist with other hand",
                    "Give quick, upward thrusts into the abdomen",
                    "Repeat until object is expelled or person becomes unconscious",
                    "If unconscious, begin CPR and check mouth for object before breaths"
                ],
                warning: "For infants under 1 year, use back blows and chest thrusts instead",
                note: "Encourage coughing if the person can cough forcefully"
            },
            {
                id: 3,
                title: "Severe Bleeding",
                icon: "🩸",
                category: "bleeding",
                description: "Control life-threatening bleeding",
                steps: [
                    "Ensure your safety - wear gloves if available",
                    "Call emergency services immediately",
                    "Apply direct pressure to wound with clean cloth",
                    "Maintain continuous pressure for 10-15 minutes",
                    "If blood soaks through, add more cloth without removing first layer",
                    "Elevate the injured area above heart level if possible",
                    "Apply a pressure bandage once bleeding slows",
                    "If bleeding won't stop, apply tourniquet 2-3 inches above wound",
                    "Note the time tourniquet was applied"
                ],
                warning: "Only use tourniquet for life-threatening limb bleeding that won't stop with direct pressure",
                note: "Never remove objects embedded in wounds"
            },
            {
                id: 4,
                title: "Burns",
                icon: "🔥",
                category: "burns",
                description: "Treatment for thermal, chemical, or electrical burns",
                steps: [
                    "Remove person from heat source",
                    "Cool burn with cool (not ice cold) running water for 10-20 minutes",
                    "Remove jewelry and tight clothing before swelling starts",
                    "Cover burn with clean, non-stick bandage or cloth",
                    "Give over-the-counter pain relief if needed",
                    "For severe burns, call emergency services",
                    "Do not apply ice, butter, or ointments",
                    "Do not break blisters"
                ],
                warning: "For electrical burns or chemical burns, ensure source is removed/neutralized first",
                note: "Seek medical attention for burns larger than 3 inches, or on face, hands, feet, joints"
            },
            {
                id: 5,
                title: "Fractures & Broken Bones",
                icon: "🦴",
                category: "fractures",
                description: "Stabilize suspected fractures",
                steps: [
                    "Do not move the person unless necessary",
                    "Call emergency services for serious fractures",
                    "Immobilize the injured area",
                    "Apply ice packs wrapped in cloth to reduce swelling",
                    "Create a splint using rigid materials and padding",
                    "Secure splint above and below the fracture",
                    "Check circulation below the injury",
                    "Treat for shock if necessary"
                ],
                warning: "Never try to realign the bone yourself",
                note: "Signs include: severe pain, swelling, deformity, inability to move"
            },
            {
                id: 6,
                title: "Heart Attack",
                icon: "💔",
                category: "cardiac",
                description: "Recognize and respond to heart attack",
                steps: [
                    "Call emergency services immediately",
                    "Have person sit down and rest in comfortable position",
                    "Give aspirin (325mg) if available and not allergic",
                    "Loosen tight clothing",
                    "Monitor breathing and consciousness",
                    "If unconscious and not breathing, begin CPR",
                    "Use AED if available"
                ],
                warning: "Symptoms: chest pain, shortness of breath, nausea, cold sweat, arm/jaw pain",
                note: "Time is critical - call for help immediately even if uncertain"
            },
            {
                id: 7,
                title: "Stroke",
                icon: "🧠",
                category: "cardiac",
                description: "Recognize F.A.S.T. signs of stroke",
                steps: [
                    "Use F.A.S.T. test: Face drooping, Arm weakness, Speech difficulty, Time to call 911",
                    "Call emergency services immediately",
                    "Note the time symptoms first appeared",
                    "Keep person calm and comfortable",
                    "Lay them down with head slightly elevated",
                    "Loosen tight clothing",
                    "Don't give food or water",
                    "Monitor breathing and consciousness"
                ],
                warning: "Every minute counts - brain cells die rapidly during stroke",
                note: "Even if symptoms improve, seek immediate medical attention"
            },
            {
                id: 8,
                title: "Allergic Reaction (Anaphylaxis)",
                icon: "🐝",
                category: "breathing",
                description: "Severe allergic reaction treatment",
                steps: [
                    "Call emergency services immediately",
                    "Help person use their epinephrine auto-injector if available",
                    "Inject into outer thigh, hold for 10 seconds",
                    "Have person lie down with legs elevated",
                    "Loosen tight clothing",
                    "Monitor breathing and pulse",
                    "Be prepared to perform CPR if needed",
                    "Give second dose after 5-15 minutes if no improvement"
                ],
                warning: "Signs: difficulty breathing, swelling of face/throat, rapid pulse, dizziness, rash",
                note: "Always seek emergency care even if symptoms improve after epinephrine"
            },
            {
                id: 9,
                title: "Poisoning",
                icon: "☠️",
                category: "poisoning",
                description: "Response to suspected poisoning",
                steps: [
                    "Call Poison Control (1-800-222-1222) or emergency services",
                    "Try to identify the poison if safe to do so",
                    "If conscious, give small sips of water unless instructed otherwise",
                    "Do not induce vomiting unless directed by Poison Control",
                    "If chemical on skin, remove clothing and rinse with water",
                    "If inhaled poison, move to fresh air immediately",
                    "Save container or sample of poison for medical personnel",
                    "Monitor breathing and consciousness"
                ],
                warning: "Never give anything by mouth to unconscious person",
                note: "Keep all potential poisons locked and out of reach of children"
            },
            {
                id: 10,
                title: "Seizures",
                icon: "🩺",
                category: "breathing",
                description: "Help someone having a seizure",
                steps: [
                    "Keep calm and time the seizure",
                    "Protect person from injury - move dangerous objects away",
                    "Cushion their head",
                    "Loosen tight clothing around neck",
                    "Turn person on their side to keep airway clear",
                    "Do NOT restrain or put anything in mouth",
                    "Stay with them until fully conscious",
                    "Call emergency services if seizure lasts >5 minutes"
                ],
                warning: "Call 911 if: first seizure, injured during seizure, difficulty breathing, seizure in water",
                note: "Most seizures stop on their own within 2-3 minutes"
            },
            {
                id: 11,
                title: "Hypothermia",
                icon: "🥶",
                category: "Cold",
                description: "Treatment for severe cold exposure",
                steps: [
                    "Move person to warm environment",
                    "Call emergency services for severe cases",
                    "Remove wet clothing gently",
                    "Cover with blankets, focusing on trunk first",
                    "Give warm beverages if conscious and able to swallow",
                    "Do not give alcohol or caffeine",
                    "Do not rub or massage extremities",
                    "Apply warm compresses to neck, chest, and groin"
                ],
                warning: "Handle gently - rough movement can trigger cardiac arrest",
                note: "Symptoms: shivering, confusion, slurred speech, drowsiness"
            },
            {
                id: 12,
                title: "Heat Stroke",
                icon: "🌡️",
                category: "breathing",
                description: "Emergency response to heat stroke",
                steps: [
                    "Call emergency services immediately",
                    "Move person to cool area",
                    "Remove excess clothing",
                    "Cool rapidly using whatever methods available",
                    "Immerse in cool water if possible",
                    "Apply ice packs to neck, armpits, and groin",
                    "Fan while misting with cool water",
                    "Monitor body temperature",
                    "Do not give fluids if unconscious"
                ],
                warning: "Heat stroke is life-threatening - core temp above 104°F (40°C)",
                note: "Different from heat exhaustion - confusion, no sweating, hot dry skin"
            },
            {
                id: 13,
                title: "Electric Shock",
                icon: "⚡",
                category: "ElectricShock",
                description: "When the body comes into contact with electricity",
                steps: [
                    "Turn off the power or use a dry, non-conductive object to separate the person from electricity.",
                    "Call emergency services immediately",
                    "If the person is not breathing or has no pulse, begin CPR immediately.",
                    "Cool burns with lukewarm water and cover with a clean cloth.",
                    "Lay the person flat, raise legs slightly, and keep them warm.",
                    "Keep checking breathing and pulse until help arrives."
                ],
                warning: "Never touch a person in contact with electricity and avoid using wet or metal objects to rescue them.",
                note: "Even if the victim seems fine, medical evaluation is necessary as internal injuries may occur."
            },
            {
                id: 14,
                title: "Head Injury",
                icon: "💀",
                category: "bleeding",
                description: "Injury to the head due to falls, accidents, or blows.",
                steps: [
                    "Keep the person still and calm.",
                    "Apply gentle pressure to stop any bleeding.",
                    "Do not move the person if neck or spinal injury is suspected.",
                    "Check breathing and pulse regularly.",
                    "Monitor for vomiting, drowsiness, or confusion.",
                    "Loosen tight clothing around the neck or chest.",
                    "Call emergency services immediately.",
                    "Keep the person warm with a blanket.",
                    "Reassure them and avoid giving food or drink."
                ],
                warning: "Avoid moving the person if neck or spinal injury is suspected.",
                note: "Even mild head injuries may cause internal damage; seek medical evaluation."
            },
            {
                id: 15,
                title: "Drowning",
                icon: "🌊",
                category: "Drowning",
                description: "When a person inhales water, leading to breathing difficulty or unconsciousness.",
                steps: [
                    "Remove the person safely from water.",
                    "Ensure your own safety before rescue.",
                    "Check breathing and pulse immediately.",
                    "Call emergency services.",
                    "Begin CPR if the person is not breathing.",
                    "Keep the person warm with dry clothing or blankets.",
                    "Place the person on their side if breathing but unconscious.",
                    "Loosen tight clothing to aid breathing.",
                    "Monitor continuously until help arrives."
                ],
                warning: "Do not enter unsafe water yourself; ensure your own safety first.",
                note: "Even if the person seems fine, delayed complications can occur; get medical help."
            },
            {
                id: 16,
                title: "Snake Bite",
                icon: "🐍",
                category: "poisoning",
                description: "Bite from a venomous or non-venomous snake.",
                steps: [
                    "Keep the person calm and still.",
                    "Move them away from the snake.",
                    "Do not cut or suck the wound.",
                    "Remove tight clothing or jewelry near the bite.",
                    "Apply a loose bandage above the bite if instructed.",
                    "Keep the bitten limb immobilized and lower than heart level.",
                    "Call emergency services immediately.",
                    "Monitor breathing and heart rate.",
                    "Do not give alcohol, food, or stimulants."
                ],
                warning: "Do not try to capture or kill the snake.",
                note: "Time is critical; antivenom may be required."
            },
            {
                id: 17,
                title: "Animal or Insect Bite",
                icon: "🦟",
                category: "poisoning",
                description: "Bites or stings from animals or insects causing injury or allergic reaction.",
                steps: [
                    "Wash the bite area with soap and water.",
                    "Apply ice or cold pack to reduce swelling.",
                    "Remove any jewelry or tight clothing near the bite.",
                    "Elevate the affected limb if possible.",
                    "Monitor for signs of allergic reaction (swelling, difficulty breathing).",
                    "Call medical help if severe reaction occurs.",
                    "Keep the person calm and still.",
                    "Cover the wound with a clean dressing.",
                    "Avoid scratching or rubbing the bite."
                ],
                warning: "Allergic reactions can be life-threatening; seek help immediately if swelling or difficulty breathing occurs.",
                note: "Even minor bites may get infected; medical evaluation is recommended."
            },
            {
                id: 18,
                title: "Shock (Circulatory Collapse)",
                icon: "💓",
                category: "breathing",
                description: "A life-threatening condition where blood circulation is insufficient for organs.",
                steps: [
                    "Lay the person flat on their back.",
                    "Raise legs slightly if no injury prevents it.",
                    "Keep the person warm with a blanket.",
                    "Loosen tight clothing around neck and waist.",
                    "Do not give food or drink.",
                    "Monitor breathing and pulse regularly.",
                    "Call emergency services immediately.",
                    "Reassure the person to reduce anxiety.",
                    "Avoid sudden movements; handle gently."
                ],
                warning: "Shock can be fatal; immediate medical attention is required.",
                note: "Internal injuries may be present even if external signs are minor."
            },
            {
                id: 19,
                title: "Asthma Attack",
                icon: "🌬️",
                category: "breathing",
                description: "Sudden narrowing of airways causing breathing difficulty.",
                steps: [
                    "Help the person sit upright and stay calm.",
                    "Encourage slow, steady breathing.",
                    "Use their inhaler (reliever) if available.",
                    "Loosen tight clothing around the chest and neck.",
                    "Call emergency services if symptoms do not improve.",
                    "Monitor breathing and alertness.",
                    "Avoid exposure to triggers (smoke, dust, strong smells).",
                    "Assist in using a spacer if prescribed.",
                    "Reassure the person continuously."
                ],
                warning: "Do not leave the person alone during an attack.",
                note: "Severe attacks can be life-threatening; immediate help may be needed."
            },
            {
                id: 20,
                title: "Frostbite",
                icon: "❄️",
                category: "Cold",
                description: "Freezing of skin and underlying tissues due to extreme cold.",
                steps: [
                    "Move the person to a warm place.",
                    "Remove wet clothing and jewelry.",
                    "Warm the affected area slowly using lukewarm water or body heat.",
                    "Do not rub or massage the area.",
                    "Cover with a clean, dry cloth or bandage.",
                    "Elevate affected limbs if possible.",
                    "Call medical services for severe frostbite.",
                    "Keep the person warm with blankets.",
                    "Encourage them to stay calm and avoid walking on frostbitten feet."
                ],
                warning: "Do not use direct heat or hot water to warm the area.",
                note: "Even minor frostbite can cause permanent tissue damage; get medical evaluation."
            },
            {
                id: 21,
                title: "Eye Injury",
                icon: "👁️",
                category: "injury",
                description: "Injury to the eye from foreign objects, chemicals, or trauma.",
                steps: [
                    "Do not rub or touch the eye.",
                    "Rinse gently with clean water if a foreign object is present.",
                    "Blink several times to try to remove small particles.",
                    "Cover with a clean cloth or eye shield.",
                    "Call professional medical help immediately.",
                    "Avoid applying pressure to the injured eye.",
                    "Remove contact lenses if possible.",
                    "Keep the person calm and seated upright.",
                    "Monitor for changes in vision or pain."
                ],
                warning: "Eye injuries can lead to permanent vision loss; always get medical attention.",
                note: "Do not attempt to remove deeply embedded objects yourself."
            },
            {
                id: 22,
                title: "Cuts and Scrapes (Lacerations & Abrasions)",
                icon: "🩹",
                category: "injury",
                description: "Injury where the skin is cut, torn, or scraped, often causing bleeding.",
                steps: [
                    "Wash your hands before touching the wound.",
                    "Gently clean the wound with clean water to remove dirt or debris.",
                    "Stop bleeding by applying gentle pressure with a clean cloth or bandage.",
                    "Apply antiseptic or antibiotic ointment if available.",
                    "Cover the wound with a sterile dressing or bandage.",
                    "Change the dressing daily or whenever it becomes wet or dirty.",
                    "Keep the wound clean and dry.",
                    "Seek medical attention if bleeding doesn’t stop or if the wound is deep."
                ],
                warning: "Deep or dirty wounds may need stitches or a tetanus shot.",
                note: "Avoid using strong antiseptics directly on open wounds as they can delay healing."
            },
            {
                id: 23,
                title: "Sprains and Strains",
                icon: "🦶",
                category: "injury",
                description: "Injury to ligaments (sprain) or muscles/tendons (strain) caused by overstretching or twisting.",
                steps: [
                    "Follow the R.I.C.E. method – Rest, Ice, Compression, and Elevation.",
                    "Rest the affected limb and avoid putting weight on it.",
                    "Apply an ice pack for 15–20 minutes every 2–3 hours.",
                    "Wrap with an elastic bandage to reduce swelling (not too tight).",
                    "Elevate the injured area above heart level if possible.",
                    "Take over-the-counter pain relief if necessary.",
                    "Avoid heat or massage in the first 48 hours.",
                    "Seek medical attention if swelling or pain is severe or if you suspect a fracture."
                ],
                warning: "Severe sprains may require medical imaging to rule out fractures.",
                note: "Do not force movement or walk on a painful joint too soon."
            },
            {
                id: 24,
                title: "Nosebleeds (Epistaxis)",
                icon: "👃",
                category: "injury",
                description: "Bleeding from the nose caused by dry air, injury, or irritation of nasal passages.",
                steps: [
                    "Sit upright and lean slightly forward (do not tilt the head back).",
                    "Pinch the soft part of the nose below the bridge for about 10 minutes.",
                    "Breathe through the mouth while pinching the nose.",
                    "Apply a cold compress to the nose and cheeks.",
                    "Avoid talking, swallowing, coughing, or spitting during the bleed.",
                    "After bleeding stops, rest and avoid blowing the nose for several hours.",
                    "If bleeding continues beyond 20 minutes, seek medical help.",
                    "For frequent nosebleeds, consult a healthcare provider."
                ],
                warning: "Do not tilt the head back — it can cause blood to flow into the throat and lead to choking or vomiting.",
                note: "Persistent or heavy nosebleeds may indicate an underlying condition."
            },
            {
                id: 25,
                title: "Bites and Stings",
                icon: "🐍",
                category: "injury",
                description: "Injury caused by animal bites, insect stings, or venomous creatures.",
                steps: [
                    "If bitten by an animal, wash the wound with soap and running water for several minutes.",
                    "Apply antiseptic and cover with a clean bandage.",
                    "For insect stings, remove the stinger if visible (scrape gently, do not squeeze).",
                    "Apply a cold pack to reduce pain and swelling.",
                    "Keep the affected area elevated if swelling occurs.",
                    "Avoid scratching the area to prevent infection.",
                    "Seek medical attention for severe allergic reactions, venomous bites, or deep wounds.",
                    "Monitor for signs of infection like redness, pus, or fever."
                ],
                warning: "In case of snake or venomous bites, keep the person still and seek emergency medical care immediately.",
                note: "Do not try to suck out venom or apply a tight tourniquet."
            },
            {
                id: 26,
                title: "Spinal Injury",
                icon: "🦴",
                category: "injury",
                description: "Injury to the spine that can affect movement or sensation.",
                steps: [
                    "Keep the person absolutely still.",
                    "Call emergency services immediately.",
                    "Support the head and neck in the position found.",
                    "Do not move the person unless there is immediate danger.",
                    "If vomiting occurs, roll the whole body as one unit (log roll).",
                    "Check breathing and pulse regularly.",
                    "Cover with a blanket to maintain warmth.",
                    "Reassure the person and prevent unnecessary movement."
                ],
                warning: "Moving a spinal injury can cause permanent paralysis.",
                note: "Always assume spinal injury in falls, car accidents, or head trauma."
            },
            {
                id: 27,
                title: "Tooth Injury",
                icon: "🦷",
                category: "injury",
                description: "Broken or knocked-out tooth due to impact or accident.",
                steps: [
                    "If tooth is knocked out, pick it up by the crown (not the root).",
                    "Rinse gently with clean water if dirty.",
                    "Place tooth in milk, saline, or under the person’s tongue.",
                    "Call a dentist immediately.",
                    "If tooth is chipped, rinse mouth and apply cold compress.",
                    "Control any bleeding with gauze.",
                    "Avoid touching or scrubbing the root surface."
                ],
                warning: "Do not try to reinsert a baby tooth.",
                note: "Getting dental help within 30 minutes gives best chance of saving the tooth."
            },
            {
                id: 28,
                title: "Ear Bleeding",
                icon: "👂",
                category: "injury",
                description: "Bleeding or discharge from ear due to trauma or infection.",
                steps: [
                    "Do not insert anything into the ear canal.",
                    "Sit the person upright to allow drainage.",
                    "Apply light pressure around the ear if external wound is present.",
                    "Call emergency services if bleeding follows a head injury.",
                    "Keep the ear dry and clean.",
                    "Do not block the ear with cotton or tissue.",
                    "Reassure and monitor for dizziness or confusion."
                ],
                warning: "Bleeding after head injury may indicate skull fracture.",
                note: "Seek immediate medical care for any ear bleeding or clear fluid discharge."
            },
            {
                id: 29,
                title: "Sunburn",
                icon: "☀️",
                category: "environmental",
                description: "Skin damage caused by overexposure to sunlight.",
                steps: [
                    "Move out of direct sunlight immediately.",
                    "Cool the skin with cool water or compresses.",
                    "Apply soothing lotion or aloe vera gel.",
                    "Drink plenty of fluids.",
                    "Avoid tight clothing on burned areas.",
                    "Do not pop blisters.",
                    "Seek medical help for severe or blistering burns."
                ],
                warning: "Severe sunburn can cause dehydration and heat exhaustion.",
                note: "Use sunscreen and protective clothing to prevent recurrence."
            },
            {
                id: 30,
                title: "Hypoglycemia (Low Blood Sugar)",
                icon: "🍬",
                category: "medical",
                description: "Low blood sugar, common in diabetics or due to skipped meals.",
                steps: [
                    "If conscious, give sugary food or drink (juice, glucose tablets, candy).",
                    "Have them rest and recheck symptoms after 10 minutes.",
                    "If no improvement, give more sugar or carbohydrate food.",
                    "If unconscious, do not give food or drink.",
                    "Call emergency services immediately.",
                    "If trained, administer glucagon injection if available."
                ],
                warning: "Do not give food to an unconscious person.",
                note: "Early treatment prevents seizures or unconsciousness."
            },
            {
                id: 31,
                title: "Hyperglycemia (High Blood Sugar)",
                icon: "🩸",
                category: "medical",
                description: "High blood sugar due to insulin shortage or missed dose.",
                steps: [
                    "Check blood sugar if possible.",
                    "Encourage water intake if the person is conscious.",
                    "Do not give sugary food or drink.",
                    "Monitor breathing and consciousness.",
                    "Call emergency services if drowsy, confused, or vomiting.",
                    "Prepare for possible diabetic ketoacidosis (DKA)."
                ],
                warning: "Untreated high sugar levels can lead to coma.",
                note: "Seek medical attention immediately if symptoms worsen."
            },
            {
                id: 32,
                title: "Food Poisoning",
                icon: "🍲",
                category: "poisoning",
                description: "Illness caused by contaminated food or drink.",
                steps: [
                    "Keep the person hydrated with water or oral rehydration solution.",
                    "Allow rest and avoid solid food until vomiting stops.",
                    "Avoid anti-vomiting medications unless prescribed.",
                    "Call a doctor if severe dehydration, blood in stool, or fever occurs.",
                    "Maintain hygiene and handwashing."
                ],
                warning: "Severe dehydration can be life-threatening, especially in children and elderly.",
                note: "Avoid dairy and greasy foods until fully recovered."
            },
            {
                id: 33,
                title: "Panic Attack",
                icon: "😰",
                category: "medical",
                description: "Sudden episode of intense fear or anxiety.",
                steps: [
                    "Stay calm and speak reassuringly.",
                    "Encourage slow, deep breathing.",
                    "Move the person to a quiet, safe environment.",
                    "Loosen tight clothing.",
                    "Stay with them until symptoms ease.",
                    "Encourage focusing on breathing or a calming object.",
                    "Seek medical help if symptoms persist or worsen."
                ],
                warning: "Do not leave the person alone during an attack.",
                note: "Reassurance and calm breathing usually help resolve mild attacks."
            },
            {
                id: 34,
                title: "Fainting (Syncope)",
                icon: "🪫",
                category: "medical",
                description: "Temporary loss of consciousness due to low blood flow to the brain.",
                steps: [
                    "Lay the person flat and elevate their legs.",
                    "Loosen tight clothing.",
                    "Check breathing and pulse.",
                    "If not breathing, begin CPR.",
                    "Keep person lying down until fully alert.",
                    "Offer water once conscious.",
                    "Seek medical help if fainting occurs repeatedly."
                ],
                warning: "If fainting follows chest pain or injury, treat as emergency.",
                note: "Do not splash water or slap the face."
            },
            {
                id: 35,
                title: "Chemical Burn",
                icon: "🧪",
                category: "burns",
                description: "Skin or eye damage caused by corrosive chemicals.",
                steps: [
                    "Wear gloves and ensure your safety first.",
                    "Remove contaminated clothing immediately.",
                    "Flush the affected area with cool running water for at least 20 minutes.",
                    "Do not apply creams or ointments.",
                    "Cover with a sterile, dry dressing.",
                    "Seek emergency medical help."
                ],
                warning: "Do not attempt to neutralize the chemical with another chemical.",
                note: "Prolonged flushing is the most effective first aid."
            },
            {
                id: 36,
                title: "Nail Injury",
                icon: "💅",
                category: "injury",
                description: "Crushed, torn, or detached nail from trauma.",
                steps: [
                    "Clean area with mild soap and water.",
                    "Apply cold compress to reduce pain and swelling.",
                    "Cover with a sterile non-stick dressing.",
                    "Do not remove partially attached nails.",
                    "Seek medical care for deep injuries or heavy bleeding."
                ],
                warning: "Avoid pulling or trimming damaged nail yourself.",
                note: "Watch for signs of infection such as redness or pus."
            },
            {
                id: 37,
                title: "Crush Injury",
                icon: "💪",
                category: "injury",
                description: "Body part trapped or crushed under heavy object.",
                steps: [
                    "Call emergency services immediately.",
                    "Do not remove crushing object unless absolutely necessary.",
                    "Control bleeding with pressure if safe to do so.",
                    "Monitor breathing and pulse.",
                    "Keep the person warm and calm.",
                    "If trapped for long, removing pressure suddenly may cause shock—wait for help."
                ],
                warning: "Crush syndrome can cause kidney failure or cardiac arrest.",
                note: "Professional medical treatment is essential."
            },
            {
                id: 38,
                title: "Foreign Object in Nose",
                icon: "👃",
                category: "injury",
                description: "Small object stuck inside nostril, common in children.",
                steps: [
                    "Do not push the object deeper.",
                    "Encourage gentle blowing through the nose.",
                    "Close the unaffected nostril and blow gently.",
                    "Do not use tools or fingers to remove it.",
                    "Seek medical help if object remains stuck."
                ],
                warning: "Avoid using cotton swabs or tweezers.",
                note: "Calmly reassure the child to prevent panic."
            },
            {
                id: 39,
                title: "Foreign Object in Ear",
                icon: "👂",
                category: "injury",
                description: "Object or insect lodged in ear canal.",
                steps: [
                    "Do not insert anything into the ear.",
                    "Tilt head to affected side and gently shake.",
                    "If insect, pour a few drops of mineral or baby oil to float it out.",
                    "Seek medical help for removal."
                ],
                warning: "Avoid using tweezers or cotton swabs.",
                note: "Improper removal may damage the eardrum."
            },
            {
                id: 40,
                title: "Jaw Injury",
                icon: "🦷",
                category: "injury",
                description: "Fracture or dislocation of jaw due to trauma.",
                steps: [
                    "Keep mouth closed if possible.",
                    "Apply cold compress to reduce pain and swelling.",
                    "Support jaw with bandage tied over head.",
                    "Do not move the jaw excessively.",
                    "Seek immediate medical help."
                ],
                warning: "Do not try to realign the jaw yourself.",
                note: "Difficulty breathing or talking requires urgent attention."
            },
            {
                id: 41,
                title: "Abdominal Injury",
                icon: "🫃",
                category: "injury",
                description: "Injury to abdomen due to blunt or penetrating trauma.",
                steps: [
                    "Call emergency services immediately.",
                    "Do not push in protruding organs—cover with moist sterile dressing.",
                    "Lay the person flat with knees slightly bent.",
                    "Do not give food or water.",
                    "Monitor for shock and breathing.",
                    "Keep the person still and calm."
                ],
                warning: "Internal bleeding may be present even if no external wound is visible.",
                note: "Prompt medical attention is critical."
            },
            {
                id: 42,
                title: "Vomiting",
                icon: "🤢",
                category: "medical",
                description: "Expulsion of stomach contents due to illness or poisoning.",
                steps: [
                    "Sit or lie the person on their side to prevent choking.",
                    "Give small sips of water after vomiting stops.",
                    "Avoid solid food until feeling better.",
                    "Monitor for dehydration.",
                    "Seek medical help if vomiting persists or contains blood."
                ],
                warning: "Do not give medicines immediately after vomiting.",
                note: "Persistent vomiting needs medical evaluation."
            },
            {
                id: 43,
                title: "Diarrhea",
                icon: "🚽",
                category: "medical",
                description: "Frequent loose stools leading to dehydration.",
                steps: [
                    "Encourage oral rehydration solution (ORS).",
                    "Avoid solid food until improvement.",
                    "Keep person hydrated with water and clear fluids.",
                    "Maintain hygiene and handwashing.",
                    "Seek medical help if blood or mucus appears in stool."
                ],
                warning: "Dehydration can develop quickly, especially in children.",
                note: "Avoid dairy and fatty foods until recovery."
            },
            {
                id: 44,
                title: "Chest Pain (Non-Cardiac)",
                icon: "😖",
                category: "medical",
                description: "Chest pain due to anxiety, strain, or mild respiratory issues.",
                steps: [
                    "Help the person rest and stay calm.",
                    "Encourage slow breathing.",
                    "Loosen tight clothing.",
                    "Call medical help if pain persists more than a few minutes.",
                    "Do not assume it’s minor — treat as potential emergency."
                ],
                warning: "Always rule out heart-related causes first.",
                note: "If in doubt, treat as a possible heart attack."
            },
            {
                id: 45,
                title: "Back Pain or Strain",
                icon: "💆",
                category: "injury",
                description: "Muscle strain or sprain of the back due to overexertion.",
                steps: [
                    "Help the person rest in a comfortable position.",
                    "Apply cold compress for 15 minutes several times a day.",
                    "Avoid heavy lifting or twisting.",
                    "Use gentle stretching after initial pain subsides.",
                    "Seek medical help if pain radiates to legs or persists."
                ],
                warning: "Do not massage if there’s swelling or severe pain.",
                note: "Persistent pain may indicate spinal or disc injury."
            },
            {
                id: 46,
                title: "Hand or Finger Cut",
                icon: "✋",
                category: "injury",
                description: "Minor to moderate bleeding injury on hand or fingers.",
                steps: [
                    "Clean the wound with clean water.",
                    "Apply antiseptic and bandage gently.",
                    "Elevate the hand to stop bleeding.",
                    "Apply ice pack to reduce swelling.",
                    "Seek medical help if deep or bleeding heavily."
                ],
                warning: "Avoid removing embedded glass or sharp objects.",
                note: "Keep bandage clean and dry."
            },
            {
                id: 47,
                title: "Eye Irritation (Non-Injury)",
                icon: "👀",
                category: "injury",
                description: "Discomfort from dust, smoke, or mild allergy.",
                steps: [
                    "Rinse eyes gently with clean water or saline.",
                    "Avoid rubbing the eyes.",
                    "Use artificial tears if available.",
                    "Seek help if redness or pain persists."
                ],
                warning: "Persistent irritation may indicate infection.",
                note: "Avoid touching or sharing eye drops."
            },
            {
                id: 48,
                title: "Puncture Wound",
                icon: "🧷",
                category: "injury",
                description: "Deep wound caused by sharp object like nail or pin.",
                steps: [
                    "Clean wound gently with running water.",
                    "Do not remove deeply embedded objects.",
                    "Cover with sterile dressing.",
                    "Seek medical help for tetanus shot.",
                    "Monitor for signs of infection."
                ],
                warning: "High risk of infection and tetanus.",
                note: "Do not apply ointment inside deep wounds."
            },
            {
                id: 49,
                title: "Blister",
                icon: "🫧",
                category: "injury",
                description: "Small fluid-filled bubble on skin due to friction or burns.",
                steps: [
                    "Do not pop the blister.",
                    "Wash area with mild soap and water.",
                    "Cover with loose bandage or gauze.",
                    "Apply ice pack for pain relief.",
                    "Seek medical help if large or infected."
                ],
                warning: "Avoid puncturing; it increases infection risk.",
                note: "Keep area dry and protected."
            },
            {
                id: 50,
                title: "Nail Puncture (Foot)",
                icon: "🦶",
                category: "injury",
                description: "Deep puncture wound often caused by stepping on a nail.",
                steps: [
                    "Clean area with soap and running water.",
                    "Stop bleeding with gentle pressure.",
                    "Apply antiseptic and bandage.",
                    "Seek medical care for tetanus booster.",
                    "Keep wound elevated and dry."
                ],
                warning: "High infection and tetanus risk; medical attention required.",
                note: "Do not apply ointments that seal in bacteria."
            },
            {
                id: 51,
                title: "Nose Injury",
                icon: "👃",
                category: "injury",
                description: "Injury to the nose due to impact or accident, often causing bleeding or swelling.",
                steps: [
                    "Have the person sit upright and lean forward slightly.",
                    "Apply gentle pressure to the soft part of the nose for 10 minutes.",
                    "Apply a cold compress to reduce swelling.",
                    "Do not tilt the head back.",
                    "Avoid blowing or picking the nose.",
                    "Seek medical help if bleeding lasts longer than 20 minutes or nose appears deformed."
                ],
                warning: "Tilting the head back can cause blood to enter the throat and lead to choking.",
                note: "Persistent bleeding or deformity needs professional attention."
            },
            {
                id: 52,
                title: "Chest Wound (Penetrating)",
                icon: "🏥",
                category: "injury",
                description: "A serious wound to the chest that may affect breathing or cause lung collapse.",
                steps: [
                    "Call emergency services immediately.",
                    "Do not remove the object if it’s still embedded.",
                    "Cover open wounds with clean cloth or sterile dressing taped on three sides (to allow air escape).",
                    "Monitor breathing and pulse.",
                    "Keep the person still and calm.",
                    "If possible, sit them in a half-sitting position to ease breathing."
                ],
                warning: "Removing an object or improper sealing can worsen the injury.",
                note: "This is a medical emergency—get professional help fast."
            },
            {
                id: 53,
                title: "Dehydration",
                icon: "💧",
                category: "medical",
                description: "Loss of fluids and electrolytes from the body due to heat, illness, or lack of water.",
                steps: [
                    "Move the person to a cool place.",
                    "Give small sips of water or oral rehydration solution (ORS).",
                    "Avoid caffeine or alcohol.",
                    "Loosen tight clothing.",
                    "If unconscious or unable to drink, seek medical help immediately."
                ],
                warning: "Severe dehydration can cause shock or kidney failure.",
                note: "Frequent, small sips of fluids are safer than large gulps."
            },
            {
                id: 54,
                title: "Heat Exhaustion",
                icon: "🌡️",
                category: "environmental",
                description: "Condition caused by loss of water and salt through sweating in hot environments.",
                steps: [
                    "Move to a cool, shaded area.",
                    "Loosen clothing and apply cool wet cloths.",
                    "Offer sips of water or electrolyte solution.",
                    "Lay the person down with legs slightly raised.",
                    "Seek medical help if vomiting or confusion occurs."
                ],
                warning: "Can progress to heatstroke if untreated.",
                note: "Rehydration and rest are key to recovery."
            },
            {
                id: 55,
                title: "Carbon Monoxide Poisoning",
                icon: "☠️",
                category: "poisoning",
                description: "Inhalation of carbon monoxide gas, leading to oxygen deprivation.",
                steps: [
                    "Move the person to fresh air immediately.",
                    "Do not enter the area unless it’s safe.",
                    "Loosen tight clothing.",
                    "Check breathing and pulse.",
                    "Perform CPR if necessary.",
                    "Call emergency services immediately."
                ],
                warning: "Never re-enter a confined space without protection.",
                note: "CO poisoning has no odor—install CO detectors at home."
            },
            {
                id: 56,
                title: "Electrical Burn",
                icon: "⚡",
                category: "ElectricShock",
                description: "Injury caused by contact with electrical current.",
                steps: [
                    "Turn off the power before touching the person.",
                    "Check for breathing and pulse.",
                    "Call emergency services immediately.",
                    "Cover entry and exit wounds with sterile dressing.",
                    "Do not cool large burns with water.",
                    "Monitor for cardiac arrest and prepare for CPR."
                ],
                warning: "Electric burns may cause hidden internal damage.",
                note: "Always seek hospital evaluation after electrical contact."
            },
            {
                id: 57,
                title: "Smoke Inhalation",
                icon: "💨",
                category: "breathing",
                description: "Breathing in smoke or toxic gases during a fire.",
                steps: [
                    "Move the person to fresh air immediately.",
                    "Check breathing and pulse.",
                    "Loosen tight clothing.",
                    "If not breathing, start CPR.",
                    "Call emergency services.",
                    "Keep the person sitting upright if possible."
                ],
                warning: "Smoke inhalation can cause delayed airway swelling.",
                note: "Medical evaluation is needed even if symptoms seem mild."
            },
            {
                id: 58,
                title: "Dog Bite",
                icon: "🐕",
                category: "bites",
                description: "Bite from dog causing puncture or tearing of skin.",
                steps: [
                    "Wash wound thoroughly with soap and water for at least 5 minutes.",
                    "Control bleeding with pressure.",
                    "Apply antiseptic and cover with clean dressing.",
                    "Seek medical help for rabies and tetanus shots.",
                    "Monitor for signs of infection."
                ],
                warning: "Dog bites carry risk of rabies and severe infection.",
                note: "Report the incident to local health authorities if needed."
            },
            {
                id: 59,
                title: "Jellyfish Sting",
                icon: "🌊",
                category: "bites",
                description: "Painful sting from jellyfish tentacles in seawater.",
                steps: [
                    "Rinse the area with seawater (not fresh water).",
                    "Remove tentacles with tweezers or gloved hands.",
                    "Soak in hot water (not scalding) for 20 minutes.",
                    "Apply vinegar if available for certain species.",
                    "Seek medical help if severe pain or allergic reaction occurs."
                ],
                warning: "Do not rub or rinse with freshwater—it can activate venom.",
                note: "Different jellyfish species require specific treatment—seek local advice."
            },
            {
                id: 60,
                title: "Scald Burn",
                icon: "♨️",
                category: "burns",
                description: "Burn caused by hot liquid or steam.",
                steps: [
                    "Cool the burn under cool running water for 20 minutes.",
                    "Remove any jewelry or tight items near the burn area.",
                    "Do not apply ice or creams.",
                    "Cover with clean, non-stick dressing.",
                    "Seek medical help for large or blistered burns."
                ],
                warning: "Do not pop blisters or apply toothpaste.",
                note: "Immediate cooling reduces pain and tissue damage."
            }
        ];


        // --- Hindi Emergency Data (Translated Examples) ---
        const emergencies_hi = [
  {
    id: 1,
    title: "सीपीआर (हृदय गति रुकना)",
    icon: "❤️",
    category: "cardiac",
    description: "हृदय गति रुकने पर जान बचाने की तकनीक",
    steps: [
      "सबसे पहले यह सुनिश्चित करें कि स्थान सुरक्षित है।",
      "कंधे पर थपथपाकर और आवाज देकर व्यक्ति की प्रतिक्रिया जांचें।",
      "तुरंत आपातकालीन सेवाओं (112/108) को कॉल करें।",
      "व्यक्ति को पीठ के बल समतल जगह पर लिटाएं।",
      "सिर को पीछे झुकाकर और ठोड़ी उठाकर वायुमार्ग खोलें।",
      "एक हाथ की हथेली छाती के बीच में रखें और दूसरे हाथ से ऊपर से दबाएं।",
      "कम से कम 2 इंच गहराई तक तेज़ और ज़ोर से दबाएं।",
      "100–120 बार प्रति मिनट दबाव दें।",
      "प्रशिक्षित होने पर 2 साँसें दें।",
      "मदद आने तक 30 दबाव और 2 साँसों का चक्र जारी रखें।"
    ],
    warning: "कभी भी जागरूक व्यक्ति पर सीपीआर न करें। यदि प्रशिक्षित नहीं हैं, तो केवल छाती पर दबाव दें।",
    note: "याद रखें: ज़ोर से दबाएं, तेज़ी से दबाएं, रुकें नहीं!"
  },
  {
    id: 2,
    title: "दम घुटना (हाइमलिक तकनीक)",
    icon: "🤐",
    category: "breathing",
    description: "किसी का दम घुटने पर सहायता करने की विधि",
    steps: [
      "पूछें 'क्या आप दम घुट रहे हैं?' यदि वे बोल या खांस नहीं पा रहे हैं, तो तुरंत कार्रवाई करें।",
      "व्यक्ति के पीछे खड़े हों।",
      "एक हाथ की मुट्ठी बनाएं और उसे नाभि के ठीक ऊपर रखें।",
      "दूसरे हाथ से मुट्ठी को पकड़ें।",
      "तेज़ और ऊपर की ओर झटका दें।",
      "जब तक वस्तु बाहर न निकल जाए या व्यक्ति बेहोश न हो जाए, दोहराएं।",
      "यदि व्यक्ति बेहोश हो जाए, तो सीपीआर शुरू करें और साँस देने से पहले मुँह की जाँच करें।"
    ],
    warning: "1 वर्ष से कम उम्र के बच्चों के लिए पीठ पर थपकी और छाती पर हल्का दबाव दें।",
    note: "यदि व्यक्ति ज़ोर से खांस सकता है, तो उसे ऐसा करने के लिए प्रोत्साहित करें।"
  },
  {
    id: 3,
    title: "भारी रक्तस्राव",
    icon: "🩸",
    category: "bleeding",
    description: "गंभीर रक्तस्राव को नियंत्रित करने की विधि",
    steps: [
      "अपनी सुरक्षा सुनिश्चित करें और यदि संभव हो तो दस्ताने पहनें।",
      "तुरंत आपातकालीन सेवाओं को कॉल करें।",
      "घाव पर साफ कपड़े से सीधे दबाव डालें।",
      "10–15 मिनट तक लगातार दबाव बनाए रखें।",
      "यदि कपड़ा भीग जाए, तो पहला परत हटाए बिना नया कपड़ा लगाएं।",
      "यदि संभव हो तो घायल भाग को हृदय से ऊपर उठाएं।",
      "रक्तस्राव रुकने पर पट्टी बांधें।",
      "यदि रक्तस्राव नहीं रुकता, तो घाव से 2–3 इंच ऊपर टॉर्निकेट लगाएं।",
      "टॉर्निकेट लगाने का समय नोट करें।"
    ],
    warning: "टॉर्निकेट केवल गंभीर स्थिति में ही उपयोग करें।",
    note: "घाव में फंसे किसी वस्तु को न निकालें।"
  },
  {
    id: 4,
    title: "जलना (बर्न)",
    icon: "🔥",
    category: "burns",
    description: "गर्मी, रसायन या बिजली से जलने का उपचार",
    steps: [
      "व्यक्ति को गर्मी के स्रोत से दूर करें।",
      "जले हुए हिस्से को ठंडे (लेकिन बर्फ जैसे नहीं) पानी से 10–20 मिनट तक धोएं।",
      "सूजन से पहले गहने या तंग कपड़े निकालें।",
      "साफ, नॉन-स्टिक पट्टी या कपड़े से ढकें।",
      "यदि आवश्यक हो तो दर्द निवारक दें।",
      "गंभीर जलने पर आपातकालीन सहायता बुलाएं।",
      "बर्फ, मक्खन या क्रीम न लगाएं।",
      "छाले न फोड़ें।"
    ],
    warning: "बिजली या रसायन से जले व्यक्ति को छूने से पहले स्रोत हटाएं।",
    note: "3 इंच से बड़े जलन या चेहरे/हाथ/पैर पर जले व्यक्ति को डॉक्टर दिखाएं।"
  },
  {
    id: 5,
    title: "हड्डी टूटना (फ्रैक्चर)",
    icon: "🦴",
    category: "fractures",
    description: "टूटी हड्डियों को स्थिर रखने की प्राथमिक सहायता",
    steps: [
      "व्यक्ति को हिलाएं नहीं जब तक बहुत ज़रूरी न हो।",
      "गंभीर फ्रैक्चर के लिए आपातकालीन सेवाओं को कॉल करें।",
      "घायल हिस्से को स्थिर रखें।",
      "सूजन कम करने के लिए बर्फ का पैक कपड़े में लपेटकर लगाएं।",
      "कठोर वस्तु से स्प्लिंट बनाएं और पट्टी से बांधें।",
      "फ्रैक्चर के ऊपर और नीचे बंधन लगाएं।",
      "रक्त संचार की जाँच करें।",
      "यदि व्यक्ति शॉक में हो, तो इलाज करें।"
    ],
    warning: "हड्डी को सीधा करने का प्रयास न करें।",
    note: "लक्षण: तेज़ दर्द, सूजन, विकृति, हिलाने में असमर्थता।"
  },
  {
    id: 6,
    title: "हार्ट अटैक",
    icon: "💔",
    category: "cardiac",
    description: "हृदयाघात को पहचानना और प्रतिक्रिया देना",
    steps: [
      "तुरंत आपातकालीन सेवाओं को कॉल करें।",
      "व्यक्ति को आरामदायक स्थिति में बैठाएं।",
      "यदि एलर्जी नहीं है, तो 325mg एस्पिरिन दें।",
      "कसे हुए कपड़े ढीले करें।",
      "साँस और चेतना पर नज़र रखें।",
      "यदि बेहोश और साँस नहीं ले रहा है, तो सीपीआर शुरू करें।",
      "यदि उपलब्ध हो तो एईडी का उपयोग करें।"
    ],
    warning: "लक्षण: सीने में दर्द, सांस की कमी, ठंडा पसीना, उल्टी, बाँह/जबड़े में दर्द।",
    note: "समय बहुत महत्वपूर्ण है — तुरंत मदद बुलाएं।"
  },
  {
    id: 7,
    title: "स्ट्रोक (लकवा)",
    icon: "🧠",
    category: "cardiac",
    description: "स्ट्रोक के F.A.S.T संकेत पहचानना",
    steps: [
      "F.A.S.T परीक्षण करें: चेहरा लटकना, बाँह कमजोर, बोलने में कठिनाई, समय — तुरंत कॉल करें।",
      "तुरंत आपातकालीन सेवाओं को कॉल करें।",
      "लक्षण शुरू होने का समय नोट करें।",
      "व्यक्ति को शांत और आरामदायक रखें।",
      "सिर थोड़ा ऊँचा रखकर लिटाएं।",
      "कसे कपड़े ढीले करें।",
      "खाना या पानी न दें।",
      "साँस और चेतना पर नज़र रखें।"
    ],
    warning: "हर मिनट महत्वपूर्ण है — स्ट्रोक में मस्तिष्क कोशिकाएँ जल्दी मरती हैं।",
    note: "लक्षण कम होने पर भी तुरंत चिकित्सा सहायता लें।"
  },
  {
    id: 8,
    title: "एलर्जी प्रतिक्रिया (एनाफिलेक्सिस)",
    icon: "🐝",
    category: "breathing",
    description: "गंभीर एलर्जी की स्थिति में क्या करें",
    steps: [
      "तुरंत आपातकालीन सेवाओं को कॉल करें।",
      "यदि उपलब्ध हो तो व्यक्ति को एपिनेफ्रिन इंजेक्शन लगवाएं।",
      "इंजेक्शन जांघ के बाहरी हिस्से में लगाएं और 10 सेकंड तक रखें।",
      "व्यक्ति को पैरों को ऊपर रखकर लिटाएं।",
      "कसे कपड़े ढीले करें।",
      "साँस और नाड़ी की निगरानी करें।",
      "जरूरत पड़ने पर सीपीआर करें।",
      "यदि सुधार नहीं होता, तो 5–15 मिनट बाद दूसरा डोज़ दें।"
    ],
    warning: "संकेत: साँस लेने में कठिनाई, चेहरे या गले की सूजन, तेज़ नाड़ी, चक्कर।",
    note: "लक्षण कम होने पर भी अस्पताल जाएं।"
  },
  {
    id: 9,
    title: "ज़हर लगना",
    icon: "☠️",
    category: "poisoning",
    description: "ज़हर खाने या सूंघने पर प्राथमिक सहायता",
    steps: [
      "तुरंत ज़हर नियंत्रण केंद्र या आपातकालीन सेवा को कॉल करें।",
      "संभव हो तो ज़हर की पहचान करें।",
      "यदि व्यक्ति होश में है तो थोड़ा पानी दें (जब तक मना न किया जाए)।",
      "उल्टी न कराएं जब तक निर्देश न मिले।",
      "यदि रसायन त्वचा पर गिरा है, तो कपड़े उतारें और पानी से धोएं।",
      "यदि गैस या धुआं सूंघा है, तो ताज़ी हवा में ले जाएं।",
      "ज़हर का डिब्बा या नमूना डॉक्टर को दिखाएं।",
      "साँस और चेतना की जाँच करें।"
    ],
    warning: "बेहोश व्यक्ति को कभी कुछ न खिलाएं।",
    note: "सभी ज़हरीली वस्तुएं बच्चों की पहुँच से दूर रखें।"
  },
  {
    id: 10,
    title: "दौरा (फिट/सीज़र)",
    icon: "🩺",
    category: "breathing",
    description: "दौरा पड़ने पर व्यक्ति की मदद करना",
    steps: [
      "शांत रहें और दौरे का समय नोट करें।",
      "चोट से बचाने के लिए आसपास की वस्तुएं हटा दें।",
      "सिर के नीचे मुलायम वस्तु रखें।",
      "गले के आस-पास के कपड़े ढीले करें।",
      "व्यक्ति को एक ओर करवट दिलाएं ताकि वायुमार्ग खुला रहे।",
      "उन्हें रोकने या मुँह में कुछ डालने की कोशिश न करें।",
      "जब तक वे पूरी तरह होश में न आ जाएं, साथ रहें।",
      "यदि दौरा 5 मिनट से अधिक चले तो एम्बुलेंस बुलाएं।"
    ],
    warning: "यदि यह पहला दौरा है या व्यक्ति घायल है, तो तुरंत मदद बुलाएं।",
    note: "ज्यादातर दौरे 2–3 मिनट में अपने आप रुक जाते हैं।"
  },
    {
    id: 11,
    title: "हाइपोथर्मिया (शरीर का तापमान गिरना)",
    icon: "🥶",
    category: "cold",
    description: "ठंड के अत्यधिक संपर्क से शरीर का तापमान खतरनाक रूप से कम होना",
    steps: [
      "व्यक्ति को तुरंत गर्म स्थान पर ले जाएं।",
      "गंभीर स्थिति में आपातकालीन सेवा को बुलाएं।",
      "गीले कपड़े धीरे से हटाएं।",
      "कंबल से ढकें, विशेषकर शरीर के ऊपरी हिस्से को।",
      "यदि व्यक्ति होश में है और निगल सकता है, तो गर्म पेय दें।",
      "शराब या कैफीन न दें।",
      "हाथ-पैर को ज़ोर से न रगड़ें।",
      "गर्दन, छाती और जांघ पर गर्म पट्टी रखें।"
    ],
    warning: "व्यक्ति को धीरे संभालें, अचानक हिलाने से हृदय रुक सकता है।",
    note: "लक्षण: कांपना, भ्रम, धीमी बोलचाल, नींद या बेहोशी।"
  },
  {
    id: 12,
    title: "हीट स्ट्रोक (लू लगना)",
    icon: "🌡️",
    category: "breathing",
    description: "अत्यधिक गर्मी के कारण शरीर का तापमान बढ़ जाना",
    steps: [
      "तुरंत आपातकालीन सेवा को बुलाएं।",
      "व्यक्ति को ठंडी जगह पर ले जाएं।",
      "अधिक कपड़े हटा दें।",
      "ठंडे पानी से शरीर को ठंडा करें या स्पंज करें।",
      "यदि संभव हो तो ठंडे पानी में डुबोएं।",
      "गर्दन, बगल और जांघों पर बर्फ पैक लगाएं।",
      "पंखे या ठंडी हवा से ठंडा करें।",
      "तापमान पर नज़र रखें।",
      "बेहोश व्यक्ति को कुछ न पिलाएं।"
    ],
    warning: "हीट स्ट्रोक जानलेवा हो सकता है — शरीर का तापमान 40°C से ऊपर चला जाता है।",
    note: "हीट एक्सॉशन से अलग — इसमें पसीना रुक जाता है और त्वचा गर्म व सूखी होती है।"
  },
  {
    id: 13,
    title: "बिजली का झटका",
    icon: "⚡",
    category: "electricshock",
    description: "शरीर का बिजली के संपर्क में आना",
    steps: [
      "बिजली का स्रोत बंद करें या सूखी लकड़ी/प्लास्टिक से व्यक्ति को अलग करें।",
      "आपातकालीन सेवा को कॉल करें।",
      "यदि साँस या नाड़ी नहीं है, तो सीपीआर शुरू करें।",
      "जले हुए हिस्से को ठंडे पानी से धोकर साफ कपड़े से ढकें।",
      "व्यक्ति को समतल लिटाकर पैरों को थोड़ा ऊपर रखें।",
      "साँस और नाड़ी की निगरानी करते रहें।"
    ],
    warning: "कभी भी बिजली के स्रोत से जुड़े व्यक्ति को सीधे न छुएं।",
    note: "अंदरूनी चोटें भी हो सकती हैं, इसलिए डॉक्टर की जाँच ज़रूरी है।"
  },
  {
    id: 14,
    title: "सिर की चोट",
    icon: "💀",
    category: "bleeding",
    description: "गिरने, दुर्घटना या किसी चीज़ के लगने से सिर पर चोट लगना",
    steps: [
      "व्यक्ति को शांत और स्थिर रखें।",
      "हल्के दबाव से खून रोकें।",
      "यदि रीढ़ या गर्दन की चोट की आशंका है, तो व्यक्ति को न हिलाएं।",
      "साँस और नाड़ी की जाँच करते रहें।",
      "यदि उल्टी, नींद या भ्रम हो, तो ध्यान दें।",
      "गले और छाती के कपड़े ढीले करें।",
      "आपातकालीन सेवा को कॉल करें।",
      "कंबल से गर्म रखें।",
      "खाना या पानी न दें।"
    ],
    warning: "गर्दन की चोट होने पर व्यक्ति को हिलाना खतरनाक हो सकता है।",
    note: "हल्की चोट भी अंदरूनी नुकसान कर सकती है — डॉक्टर से जाँच कराएं।"
  },
  {
    id: 15,
    title: "डूबना",
    icon: "🌊",
    category: "drowning",
    description: "जब व्यक्ति पानी में सांस नहीं ले पाता या बेहोश हो जाता है",
    steps: [
      "सुरक्षित तरीके से व्यक्ति को पानी से बाहर निकालें।",
      "पहले अपनी सुरक्षा सुनिश्चित करें।",
      "साँस और नाड़ी की जाँच करें।",
      "आपातकालीन सेवा को कॉल करें।",
      "यदि साँस नहीं ले रहा है, तो सीपीआर शुरू करें।",
      "व्यक्ति को सूखे कपड़े या कंबल से ढकें।",
      "यदि बेहोश लेकिन साँस ले रहा है, तो एक ओर करवट दें।",
      "कसे कपड़े ढीले करें।",
      "मदद आने तक निगरानी करें।"
    ],
    warning: "खतरनाक पानी में खुद न उतरें।",
    note: "व्यक्ति ठीक दिखे तब भी डॉक्टर को दिखाना ज़रूरी है।"
  },
  {
    id: 16,
    title: "साँप का काटना",
    icon: "🐍",
    category: "poisoning",
    description: "ज़हरीले या बिना ज़हर वाले साँप के काटने की स्थिति",
    steps: [
      "व्यक्ति को शांत और स्थिर रखें।",
      "उसे साँप से दूर ले जाएं।",
      "घाव को न काटें और ज़हर चूसने की कोशिश न करें।",
      "कसे कपड़े और गहने हटाएं।",
      "निर्देश मिलने पर हल्की पट्टी लगाएं।",
      "काटे गए हिस्से को हृदय से नीचे रखें।",
      "तुरंत आपातकालीन सेवा को बुलाएं।",
      "साँस और नाड़ी पर नज़र रखें।",
      "शराब या भोजन न दें।"
    ],
    warning: "साँप को पकड़ने या मारने की कोशिश न करें।",
    note: "एंटीवेनम की ज़रूरत हो सकती है — समय महत्वपूर्ण है।"
  },
  {
    id: 17,
    title: "जानवर या कीट का काटना",
    icon: "🦟",
    category: "poisoning",
    description: "जानवरों या कीटों के काटने से लगी चोट या एलर्जी",
    steps: [
      "घाव को साबुन और पानी से धोएं।",
      "सूजन कम करने के लिए बर्फ लगाएं।",
      "पास के गहने या तंग कपड़े हटाएं।",
      "यदि संभव हो तो अंग को ऊपर उठाएं।",
      "एलर्जी के लक्षणों (सूजन, सांस की तकलीफ़) पर नज़र रखें।",
      "गंभीर स्थिति में तुरंत डॉक्टर को बुलाएं।",
      "व्यक्ति को शांत रखें।",
      "घाव को साफ पट्टी से ढकें।",
      "खरोंचने या रगड़ने से बचें।"
    ],
    warning: "गंभीर एलर्जी में तुरंत चिकित्सा सहायता लें।",
    note: "छोटी चोटें भी संक्रमित हो सकती हैं — डॉक्टर की सलाह लें।"
  },
  {
    id: 18,
    title: "शॉक (रक्त परिसंचरण विफलता)",
    icon: "💓",
    category: "breathing",
    description: "शरीर के अंगों तक पर्याप्त रक्त न पहुँचने की स्थिति",
    steps: [
      "व्यक्ति को पीठ के बल लिटाएं।",
      "यदि संभव हो तो पैरों को थोड़ा ऊँचा करें।",
      "कंबल से गर्म रखें।",
      "कसे कपड़े ढीले करें।",
      "खाना या पानी न दें।",
      "साँस और नाड़ी की जाँच करें।",
      "आपातकालीन सेवा को कॉल करें।",
      "व्यक्ति को आश्वस्त करें।",
      "धीरे-धीरे संभालें।"
    ],
    warning: "शॉक जानलेवा हो सकता है — तुरंत इलाज की आवश्यकता होती है।",
    note: "भीतरी चोटें भी इसका कारण हो सकती हैं।"
  },
  {
    id: 19,
    title: "अस्थमा अटैक (दमा का दौरा)",
    icon: "🌬️",
    category: "breathing",
    description: "साँस की नलियों का अचानक सिकुड़ जाना जिससे साँस लेने में कठिनाई होती है",
    steps: [
      "व्यक्ति को सीधा बैठाएं और शांत रहने को कहें।",
      "धीमी और गहरी साँस लेने के लिए प्रेरित करें।",
      "उनका इनहेलर (रिलीवर) उपयोग करने में मदद करें।",
      "छाती और गर्दन के कपड़े ढीले करें।",
      "यदि लक्षण न सुधरें तो आपातकालीन सहायता बुलाएं।",
      "साँस और चेतना पर ध्यान रखें।",
      "धूल, धुआं या तेज़ गंध से दूर रखें।",
      "यदि स्पेसर उपलब्ध है तो उपयोग करें।",
      "लगातार हिम्मत बढ़ाते रहें।"
    ],
    warning: "दौरे के दौरान व्यक्ति को अकेला न छोड़ें।",
    note: "गंभीर दौरे में तुरंत डॉक्टर की मदद लें।"
  },
  {
    id: 20,
    title: "फ्रॉस्टबाइट (त्वचा जमना)",
    icon: "❄️",
    category: "cold",
    description: "अत्यधिक ठंड में त्वचा और नीचे के ऊतकों का जम जाना",
    steps: [
      "व्यक्ति को गर्म स्थान पर ले जाएं।",
      "गीले कपड़े और गहने हटाएं।",
      "प्रभावित हिस्से को गुनगुने पानी या शरीर की गर्मी से धीरे-धीरे गर्म करें।",
      "रगड़ें या मालिश न करें।",
      "साफ, सूखे कपड़े या पट्टी से ढकें।",
      "संभव हो तो प्रभावित अंग को ऊपर उठाएं।",
      "गंभीर स्थिति में आपातकालीन सेवा बुलाएं।",
      "कंबल से गर्म रखें।",
      "ठंडे हिस्से पर चलने से बचाएं।"
    ],
    warning: "सीधे गर्म पानी या हीटर से गर्म न करें।",
    note: "हल्की फ्रॉस्टबाइट भी स्थायी नुकसान कर सकती है।"
  },
  {
    id: 21,
    title: "आँख की चोट",
    icon: "👁️",
    category: "injury",
    description: "धूल, रसायन या चोट से आँख में क्षति होना",
    steps: [
      "आँख को न रगड़ें और न छुएं।",
      "यदि कोई वस्तु दिख रही है तो साफ पानी से धीरे से धोएं।",
      "छोटे कण हटाने के लिए कई बार पलकें झपकाएं।",
      "साफ कपड़े या आँख की ढाल से ढकें।",
      "तुरंत चिकित्सक से संपर्क करें।",
      "आँख पर दबाव न डालें।",
      "यदि संभव हो तो कॉन्टैक्ट लेंस हटा दें।",
      "व्यक्ति को शांत रखें और सीधा बैठाएं।",
      "दृष्टि या दर्द में बदलाव पर ध्यान दें।"
    ],
    warning: "आँख की चोट स्थायी नुकसान पहुंचा सकती है, तुरंत चिकित्सा लें।",
    note: "गहराई से फंसी वस्तु को खुद निकालने की कोशिश न करें।"
  },
  {
    id: 22,
    title: "कटना और खरोंच (लैसरेशन व अब्रेशन)",
    icon: "🩹",
    category: "injury",
    description: "त्वचा के कटने, फटने या खरोंचने से हुई चोट",
    steps: [
      "घाव छूने से पहले हाथ धोएं।",
      "साफ पानी से घाव को धोकर गंदगी हटाएं।",
      "साफ कपड़े या पट्टी से हल्का दबाव डालकर खून रोकें।",
      "एंटीसेप्टिक या एंटीबायोटिक मरहम लगाएं।",
      "स्टेराइल पट्टी या बैंडेज से ढकें।",
      "हर दिन या गीला होने पर पट्टी बदलें।",
      "घाव को साफ और सूखा रखें।",
      "यदि खून नहीं रुकता या गहरा घाव है तो डॉक्टर को दिखाएं।"
    ],
    warning: "गहरे या गंदे घाव में टिटनेस का खतरा रहता है।",
    note: "मजबूत रसायन सीधे घाव पर न लगाएं।"
  },
  {
    id: 23,
    title: "मचाल (स्प्रेन) और खिंचाव (स्ट्रेन)",
    icon: "🦶",
    category: "injury",
    description: "मांसपेशियों या लिगामेंट्स के ज़्यादा खिंचने से चोट लगना",
    steps: [
      "R.I.C.E. विधि अपनाएं — आराम (Rest), बर्फ (Ice), दबाव (Compression), ऊँचाई (Elevation)।",
      "प्रभावित अंग को आराम दें और वजन न डालें।",
      "हर 2–3 घंटे में 15–20 मिनट बर्फ लगाएं।",
      "इलास्टिक बैंडेज से बांधें (बहुत कसकर नहीं)।",
      "यदि संभव हो तो अंग को हृदय से ऊपर रखें।",
      "जरूरत पड़ने पर दर्द निवारक लें।",
      "पहले 48 घंटे गर्मी या मालिश न करें।",
      "दर्द या सूजन बढ़ने पर डॉक्टर से सलाह लें।"
    ],
    warning: "गंभीर मचाल में हड्डी टूटने की संभावना रहती है।",
    note: "जबरदस्ती चलने या हिलाने की कोशिश न करें।"
  },
  {
    id: 24,
    title: "नाक से खून बहना (नाक का रक्तस्राव)",
    icon: "👃",
    category: "injury",
    description: "सूखी हवा, चोट या संक्रमण से नाक से खून निकलना",
    steps: [
      "सीधे बैठें और सिर थोड़ा आगे झुकाएं (पीछे नहीं)।",
      "नाक के नरम हिस्से को 10 मिनट तक दबाकर रखें।",
      "मुँह से सांस लें।",
      "नाक और गाल पर ठंडी पट्टी लगाएं।",
      "खून रुकने तक बात न करें या न थूकें।",
      "खून रुकने के बाद कुछ घंटे नाक न फूंकें।",
      "20 मिनट से अधिक खून बहने पर डॉक्टर को दिखाएं।",
      "बार-बार नाक से खून आने पर जांच कराएं।"
    ],
    warning: "सिर पीछे झुकाने से खून गले में जा सकता है और दम घुट सकता है।",
    note: "लगातार या भारी रक्तस्राव गंभीर हो सकता है।"
  },
  {
    id: 25,
    title: "काटना या डंक लगना",
    icon: "🐍",
    category: "injury",
    description: "जानवर या कीड़े के काटने/डंक से हुई चोट या जलन",
    steps: [
      "पशु काटने पर साबुन और पानी से घाव धोएं।",
      "एंटीसेप्टिक लगाकर पट्टी करें।",
      "कीड़े का डंक दिखे तो धीरे से निकालें (दबाएं नहीं)।",
      "सूजन कम करने के लिए ठंडी पट्टी लगाएं।",
      "सूजन होने पर प्रभावित हिस्सा ऊपर रखें।",
      "खुजली या रगड़ने से बचें।",
      "गंभीर एलर्जी या ज़हरीले डंक पर तुरंत चिकित्सा लें।",
      "संक्रमण के लक्षण दिखने पर डॉक्टर को दिखाएं।"
    ],
    warning: "साँप या ज़हरीले जीव के काटने पर व्यक्ति को हिलाएं नहीं, तुरंत अस्पताल ले जाएं।",
    note: "ज़हर चूसने या टॉर्निकेट लगाने की कोशिश न करें।"
  },
  {
    id: 26,
    title: "रीढ़ की चोट (स्पाइनल इंजरी)",
    icon: "🦴",
    category: "injury",
    description: "रीढ़ की हड्डी में चोट लगना जिससे शरीर का नियंत्रण प्रभावित हो सकता है",
    steps: [
      "व्यक्ति को बिल्कुल स्थिर रखें।",
      "तुरंत आपातकालीन सेवा को बुलाएं।",
      "सिर और गर्दन को उसी स्थिति में सहारा दें।",
      "जब तक खतरा न हो, व्यक्ति को न हिलाएं।",
      "यदि उल्टी हो, तो पूरे शरीर को एक साथ करवट दिलाएं।",
      "साँस और नाड़ी की जाँच करें।",
      "कंबल से गर्म रखें।",
      "व्यक्ति को शांत रखें।"
    ],
    warning: "रीढ़ को हिलाने से स्थायी लकवा हो सकता है।",
    note: "गिरने, दुर्घटना या सिर पर चोट के बाद हमेशा रीढ़ की चोट की संभावना मानें।"
  },
  {
    id: 27,
    title: "दांत की चोट",
    icon: "🦷",
    category: "injury",
    description: "दांत टूटना या बाहर निकल जाना",
    steps: [
      "यदि दांत गिर गया है, तो उसे ऊपर से (क्राउन से) पकड़ें, जड़ से नहीं।",
      "यदि गंदा हो तो साफ पानी से हल्के से धोएं।",
      "दांत को दूध, नमक वाले पानी या लार में रखें।",
      "तुरंत दंत चिकित्सक को दिखाएं।",
      "यदि दांत टूटा है, तो ठंडी पट्टी लगाएं।",
      "खून रोकने के लिए साफ कपड़ा दबाएं।",
      "जड़ को रगड़ें या छूएं नहीं।"
    ],
    warning: "दूध के दांत को वापस लगाने की कोशिश न करें।",
    note: "30 मिनट के अंदर इलाज मिलने पर दांत बचाया जा सकता है।"
  },
  {
    id: 28,
    title: "कान से खून आना",
    icon: "👂",
    category: "injury",
    description: "कान से खून या द्रव निकलना — संक्रमण या चोट का संकेत",
    steps: [
      "कान में कुछ भी न डालें।",
      "व्यक्ति को सीधा बैठाएं ताकि द्रव बाहर निकले।",
      "अगर बाहरी चोट है तो आसपास हल्का दबाव दें।",
      "सिर की चोट के बाद खून आने पर तुरंत डॉक्टर को बुलाएं।",
      "कान को सूखा और साफ रखें।",
      "कॉटन या टिश्यू से कान बंद न करें।",
      "यदि चक्कर या भ्रम हो तो ध्यान रखें।"
    ],
    warning: "सिर की चोट के बाद कान से खून आना खोपड़ी फ्रैक्चर का संकेत हो सकता है।",
    note: "किसी भी कान से खून या पारदर्शी तरल आने पर तुरंत डॉक्टर को दिखाएं।"
  },
  {
    id: 29,
    title: "धूप से जलना (सनबर्न)",
    icon: "☀️",
    category: "environmental",
    description: "सूरज की अधिक किरणों से त्वचा जलना या लाल होना",
    steps: [
      "व्यक्ति को तुरंत धूप से बाहर निकालें।",
      "ठंडे पानी या गीले कपड़े से त्वचा ठंडी करें।",
      "एलोवेरा जेल या मॉइस्चराइज़र लगाएं।",
      "पर्याप्त मात्रा में पानी पिलाएं।",
      "तंग कपड़े न पहनाएं।",
      "छालों को न फोड़ें।",
      "गंभीर जलन पर डॉक्टर को दिखाएं।"
    ],
    warning: "गंभीर सनबर्न से डिहाइड्रेशन या हीट एक्सॉशन हो सकता है।",
    note: "भविष्य में सनस्क्रीन और ढकने वाले कपड़े पहनें।"
  },
  {
    id: 30,
    title: "लो ब्लड शुगर (हाइपोग्लाइसीमिया)",
    icon: "🍬",
    category: "medical",
    description: "रक्त में शर्करा की कमी, खासकर मधुमेह के मरीजों में",
    steps: [
      "यदि व्यक्ति होश में है तो मीठा पेय या ग्लूकोज़ दें।",
      "10 मिनट बाद लक्षणों की जाँच करें।",
      "सुधार न होने पर फिर से चीनी या कार्बोहाइड्रेट दें।",
      "यदि बेहोश है, तो कुछ भी मुँह से न दें।",
      "आपातकालीन सेवा को कॉल करें।",
      "यदि प्रशिक्षित हैं तो ग्लूकागन इंजेक्शन लगाएं।"
    ],
    warning: "बेहोश व्यक्ति को कुछ भी खाने-पीने के लिए न दें।",
    note: "जल्दी उपचार से दौरे या बेहोशी रोकी जा सकती है।"
  },
  {
    id: 31,
    title: "उच्च रक्त शर्करा (हाइपरग्लाइसीमिया)",
    icon: "🩸",
    category: "medical",
    description: "शरीर में इंसुलिन की कमी या खुराक छूटने से रक्त शर्करा का बढ़ जाना",
    steps: [
      "यदि संभव हो तो रक्त शर्करा की जाँच करें।",
      "व्यक्ति को पानी पीने के लिए प्रोत्साहित करें यदि वह होश में है।",
      "मीठा खाना या पेय न दें।",
      "साँस और चेतना पर ध्यान रखें।",
      "यदि उल्टी, भ्रम या नींद जैसी स्थिति है तो तुरंत डॉक्टर को बुलाएं।",
      "मधुमेह के मरीजों में DKA (डायबिटिक कीटोएसिडोसिस) की संभावना पर नज़र रखें।"
    ],
    warning: "उपचार न मिलने पर कोमा हो सकता है।",
    note: "लक्षण बढ़ने पर तुरंत चिकित्सकीय सहायता लें।"
  },
  {
    id: 32,
    title: "भोजन विषाक्तता (फूड पॉइज़निंग)",
    icon: "🍲",
    category: "poisoning",
    description: "दूषित भोजन या पेय से बीमारी होना",
    steps: [
      "व्यक्ति को पानी या ओआरएस से हाइड्रेट रखें।",
      "उल्टी बंद होने तक ठोस भोजन से बचें।",
      "डॉक्टर की सलाह के बिना उल्टी रोकने की दवा न दें।",
      "यदि डिहाइड्रेशन, बुखार या मल में खून है तो डॉक्टर को बुलाएं।",
      "स्वच्छता बनाए रखें और हाथ धोएं।"
    ],
    warning: "डिहाइड्रेशन विशेषकर बच्चों और बुज़ुर्गों में जानलेवा हो सकता है।",
    note: "ठीक होने तक डेयरी और तैलीय भोजन न दें।"
  },
  {
    id: 33,
    title: "घबराहट का दौरा (पैनिक अटैक)",
    icon: "😰",
    category: "medical",
    description: "अचानक तेज़ डर या चिंता का दौरा पड़ना",
    steps: [
      "शांत रहें और व्यक्ति को भरोसा दिलाएं।",
      "धीमी और गहरी साँस लेने के लिए प्रेरित करें।",
      "व्यक्ति को शांत और सुरक्षित जगह पर ले जाएं।",
      "कपड़े ढीले करें।",
      "लक्षण कम होने तक साथ रहें।",
      "साँस या किसी स्थिर वस्तु पर ध्यान केंद्रित करने को कहें।",
      "लक्षण लंबे समय तक रहने पर चिकित्सा सहायता लें।"
    ],
    warning: "दौरे के दौरान व्यक्ति को अकेला न छोड़ें।",
    note: "शांत वातावरण और भरोसा सबसे प्रभावी इलाज हैं।"
  },
  {
    id: 34,
    title: "बेहोशी (सिंकोप)",
    icon: "🪫",
    category: "medical",
    description: "मस्तिष्क तक रक्त प्रवाह कम होने से थोड़ी देर के लिए चेतना खोना",
    steps: [
      "व्यक्ति को सीधा लिटाएं और पैरों को ऊपर करें।",
      "कसे कपड़े ढीले करें।",
      "साँस और नाड़ी की जाँच करें।",
      "यदि साँस नहीं है तो सीपीआर शुरू करें।",
      "पूरी तरह होश आने तक व्यक्ति को लेटे रहने दें।",
      "होश आने पर पानी दें।",
      "बार-बार बेहोश होने पर डॉक्टर को दिखाएं।"
    ],
    warning: "यदि बेहोशी के साथ सीने में दर्द या चोट हो तो यह आपात स्थिति है।",
    note: "पानी छिड़कने या थप्पड़ मारने की आवश्यकता नहीं।"
  },
  {
    id: 35,
    title: "रासायनिक जलन",
    icon: "🧪",
    category: "burns",
    description: "तेज़ रसायनों के संपर्क से त्वचा या आँखों में जलन होना",
    steps: [
      "अपनी सुरक्षा सुनिश्चित करें और दस्ताने पहनें।",
      "प्रदूषित कपड़े तुरंत हटाएं।",
      "प्रभावित क्षेत्र को कम से कम 20 मिनट तक ठंडे पानी से धोएं।",
      "क्रीम या मरहम न लगाएं।",
      "सूखी, साफ पट्टी से ढकें।",
      "आपातकालीन चिकित्सा सहायता लें।"
    ],
    warning: "रसायन को दूसरे रसायन से निष्क्रिय करने की कोशिश न करें।",
    note: "लंबे समय तक धोना सबसे प्रभावी प्राथमिक उपचार है।"
  },
  {
    id: 36,
    title: "नाखून की चोट",
    icon: "💅",
    category: "injury",
    description: "नाखून का टूटना, फटना या उखड़ जाना",
    steps: [
      "क्षेत्र को साबुन और पानी से साफ करें।",
      "दर्द और सूजन कम करने के लिए ठंडी पट्टी लगाएं।",
      "नॉन-स्टिक पट्टी से ढकें।",
      "आधे जुड़े नाखून को न निकालें।",
      "गहरी चोट या अत्यधिक खून बहने पर डॉक्टर को दिखाएं।"
    ],
    warning: "खुद से नाखून खींचने की कोशिश न करें।",
    note: "संक्रमण के संकेत जैसे लालिमा या पस दिखने पर चिकित्सा लें।"
  },
  {
    id: 37,
    title: "कुचलने की चोट (क्रश इंजरी)",
    icon: "💪",
    category: "injury",
    description: "शरीर का कोई भाग भारी वस्तु के नीचे दब जाना",
    steps: [
      "तुरंत आपातकालीन सेवा को बुलाएं।",
      "जब तक ज़रूरी न हो, वस्तु न हटाएं।",
      "यदि संभव हो तो रक्तस्राव रोकें।",
      "साँस और नाड़ी की जाँच करें।",
      "व्यक्ति को गर्म और शांत रखें।",
      "यदि व्यक्ति लंबे समय तक दबा रहा है, तो अचानक दबाव न हटाएं।"
    ],
    warning: "लंबे समय तक दबने से किडनी फेल या हृदय रुक सकता है।",
    note: "व्यावसायिक चिकित्सा सहायता आवश्यक है।"
  },
  {
    id: 38,
    title: "नाक में वस्तु फंसना",
    icon: "👃",
    category: "injury",
    description: "नाक के अंदर छोटा वस्तु फंस जाना (अक्सर बच्चों में)",
    steps: [
      "वस्तु को गहराई में न धकेलें।",
      "व्यक्ति से हल्का फूंक मारने को कहें।",
      "साफ नथुने को बंद करके धीरे से फूंकें।",
      "उँगलियों या उपकरणों से वस्तु निकालने की कोशिश न करें।",
      "यदि वस्तु न निकले तो डॉक्टर को दिखाएं।"
    ],
    warning: "कॉटन स्वाब या पिन जैसी चीज़ों का उपयोग न करें।",
    note: "बच्चे को शांत रखें ताकि घबराहट न हो।"
  },
  {
    id: 39,
    title: "कान में वस्तु या कीड़ा फंसना",
    icon: "👂",
    category: "injury",
    description: "कान की नली में वस्तु या कीड़ा फंस जाना",
    steps: [
      "कान में कुछ भी न डालें।",
      "सिर को उस दिशा में झुकाएं ताकि वस्तु बाहर निकले।",
      "यदि कीड़ा है, तो कुछ बूंदें तेल डालें ताकि वह बाहर तैरे।",
      "यदि वस्तु बाहर न निकले तो डॉक्टर से मदद लें।"
    ],
    warning: "ट्वीजर या कॉटन स्वाब का उपयोग न करें।",
    note: "गलत प्रयास से कान का पर्दा फट सकता है।"
  },
  {
    id: 40,
    title: "जबड़े की चोट",
    icon: "🦷",
    category: "injury",
    description: "जबड़े की हड्डी टूटना या खिसकना",
    steps: [
      "यदि संभव हो तो मुँह बंद रखें।",
      "सूजन कम करने के लिए ठंडी पट्टी लगाएं।",
      "सिर के ऊपर से कपड़े या पट्टी से जबड़े को सहारा दें।",
      "जबड़े को हिलाएं नहीं।",
      "तुरंत डॉक्टर को दिखाएं।"
    ],
    warning: "जबड़े को सीधा करने की कोशिश न करें।",
    note: "साँस लेने या बोलने में कठिनाई होने पर तुरंत सहायता लें।"
  },
  {
    id: 41,
    title: "पेट की चोट",
    icon: "🫃",
    category: "injury",
    description: "तेज़ झटके, दुर्घटना या चोट से पेट में अंदरूनी या बाहरी चोट लगना",
    steps: [
      "तुरंत आपातकालीन सेवा को कॉल करें।",
      "यदि अंग बाहर आ गया हो तो उसे वापस न डालें — साफ गीले कपड़े से ढकें।",
      "व्यक्ति को पीठ के बल लिटाएं और घुटने हल्के मोड़ें।",
      "खाना या पानी न दें।",
      "शॉक और साँस पर नज़र रखें।",
      "व्यक्ति को शांत और स्थिर रखें।"
    ],
    warning: "अंदरूनी रक्तस्राव हो सकता है भले ही बाहरी घाव न दिखे।",
    note: "तुरंत चिकित्सा सहायता आवश्यक है।"
  },
  {
    id: 42,
    title: "उल्टी",
    icon: "🤢",
    category: "medical",
    description: "बीमारी या विषाक्त पदार्थों के कारण पेट की सामग्री का बाहर आना",
    steps: [
      "व्यक्ति को करवट से लिटाएं ताकि दम न घुटे।",
      "उल्टी रुकने के बाद छोटे-छोटे घूंट पानी दें।",
      "बेहतर महसूस होने तक ठोस भोजन से बचें।",
      "डिहाइड्रेशन के लक्षण देखें।",
      "लगातार या खून वाली उल्टी पर डॉक्टर को दिखाएं।"
    ],
    warning: "उल्टी के तुरंत बाद दवा न दें।",
    note: "बार-बार उल्टी होने पर चिकित्सा जांच आवश्यक है।"
  },
  {
    id: 43,
    title: "दस्त (डायरिया)",
    icon: "🚽",
    category: "medical",
    description: "बार-बार पतले मल आना जिससे शरीर में पानी की कमी हो सकती है",
    steps: [
      "ओआरएस या इलेक्ट्रोलाइट पेय दें।",
      "सुधार होने तक ठोस भोजन न दें।",
      "स्वच्छ पानी और तरल पदार्थ देते रहें।",
      "स्वच्छता और हाथ धोने की आदत रखें।",
      "यदि मल में खून या बलगम दिखे तो डॉक्टर को दिखाएं।"
    ],
    warning: "डिहाइड्रेशन बच्चों और बुजुर्गों में जल्दी हो सकता है।",
    note: "ठीक होने तक दूध और तैलीय भोजन से परहेज़ करें।"
  },
  {
    id: 44,
    title: "छाती में दर्द (गैर-हृदय संबंधी)",
    icon: "😖",
    category: "medical",
    description: "चिंता, खिंचाव या हल्के श्वसन संक्रमण के कारण छाती में दर्द होना",
    steps: [
      "व्यक्ति को आरामदायक स्थिति में बैठाएं।",
      "धीरे-धीरे साँस लेने को कहें।",
      "कपड़े ढीले करें।",
      "दर्द कुछ मिनट से अधिक रहे तो डॉक्टर को दिखाएं।",
      "दर्द को हल्का न समझें — यह आपात स्थिति हो सकती है।"
    ],
    warning: "पहले हृदय संबंधी दर्द को बाहर करना आवश्यक है।",
    note: "संदेह होने पर इसे हार्ट अटैक की तरह ही मानें।"
  },
  {
    id: 45,
    title: "पीठ दर्द या खिंचाव",
    icon: "💆",
    category: "injury",
    description: "मांसपेशियों के खिंचने या ज़्यादा मेहनत से पीठ में दर्द होना",
    steps: [
      "व्यक्ति को आरामदायक स्थिति में लिटाएं।",
      "15 मिनट के लिए ठंडी पट्टी लगाएं, दिन में कई बार दोहराएं।",
      "भारी वस्तुएं उठाने से बचें।",
      "दर्द कम होने पर हल्की स्ट्रेचिंग करें।",
      "दर्द या झनझनाहट बढ़ने पर डॉक्टर को दिखाएं।"
    ],
    warning: "सूजन या तेज़ दर्द में मालिश न करें।",
    note: "लगातार दर्द रीढ़ या डिस्क समस्या का संकेत हो सकता है।"
  },
  {
    id: 46,
    title: "हाथ या उंगली कटना",
    icon: "✋",
    category: "injury",
    description: "हाथ या उंगली पर कट लगना या हल्का खून बहना",
    steps: [
      "साफ पानी से घाव को धोएं।",
      "एंटीसेप्टिक लगाकर पट्टी करें।",
      "खून रोकने के लिए हाथ ऊपर उठाएं।",
      "सूजन कम करने के लिए ठंडी पट्टी लगाएं।",
      "गहरा या लगातार खून बहने पर डॉक्टर को दिखाएं।"
    ],
    warning: "फंसी हुई वस्तु को खुद से न निकालें।",
    note: "पट्टी को सूखा और साफ रखें।"
  },
  {
    id: 47,
    title: "आँख में जलन (गैर-चोट)",
    icon: "👀",
    category: "injury",
    description: "धूल, धुआं या एलर्जी के कारण आँख में असुविधा होना",
    steps: [
      "साफ पानी या सलाइन से आँख को धोएं।",
      "आँख को रगड़ें नहीं।",
      "जरूरत हो तो कृत्रिम आँसू (आई ड्रॉप) डालें।",
      "लालिमा या दर्द न घटे तो डॉक्टर को दिखाएं।"
    ],
    warning: "लंबे समय तक जलन संक्रमण का संकेत हो सकती है।",
    note: "दूसरों की आई ड्रॉप साझा न करें।"
  },
  {
    id: 48,
    title: "गहरे छेद वाला घाव (पंक्चर वाउंड)",
    icon: "🧷",
    category: "injury",
    description: "नुकीली वस्तु जैसे कील या पिन से गहरा घाव होना",
    steps: [
      "साफ पानी से धीरे-धीरे धोएं।",
      "गहराई में फंसी वस्तु को न निकालें।",
      "साफ पट्टी से ढकें।",
      "टिटनेस टीका लगवाएं।",
      "संक्रमण के लक्षणों की जाँच करें।"
    ],
    warning: "ऐसे घाव में संक्रमण और टिटनेस का खतरा अधिक होता है।",
    note: "गहरे घाव में मरहम अंदर न लगाएं।"
  },
  {
    id: 49,
    title: "फफोले (ब्लिस्टर)",
    icon: "🫧",
    category: "injury",
    description: "त्वचा पर रगड़ या जलन से बने छोटे फोके",
    steps: [
      "फफोले को फोड़ें नहीं।",
      "माइल्ड साबुन और पानी से साफ करें।",
      "ढीली पट्टी या गॉज से ढकें।",
      "दर्द कम करने के लिए ठंडी पट्टी लगाएं।",
      "बड़े या संक्रमित फफोले पर डॉक्टर को दिखाएं।"
    ],
    warning: "फोड़ने से संक्रमण का खतरा बढ़ जाता है।",
    note: "क्षेत्र को सूखा और सुरक्षित रखें।"
  },
  {
    id: 50,
    title: "पैर में कील चुभना (नाखून पंक्चर)",
    icon: "🦶",
    category: "injury",
    description: "पैर में कील या नुकीली वस्तु से गहरा घाव होना",
    steps: [
      "साबुन और पानी से क्षेत्र को धोएं।",
      "हल्का दबाव देकर खून रोकें।",
      "एंटीसेप्टिक लगाकर पट्टी करें।",
      "टिटनेस टीका लगवाएं।",
      "घाव को ऊँचा और सूखा रखें।"
    ],
    warning: "ऐसे घाव में संक्रमण और टिटनेस का खतरा अधिक होता है।",
    note: "घाव को मरहम से न ढकें जो बैक्टीरिया को अंदर फँसा दे।"
  },
  {
    id: 51,
    title: "नाक की चोट",
    icon: "👃",
    category: "injury",
    description: "टक्कर या गिरने से नाक में चोट लगना, सूजन या खून आना",
    steps: [
      "व्यक्ति को सीधा बैठाएं और सिर थोड़ा आगे झुकाएं।",
      "नाक के नरम हिस्से को 10 मिनट तक दबाकर रखें।",
      "सूजन कम करने के लिए ठंडी पट्टी लगाएं।",
      "सिर पीछे न झुकाएं।",
      "नाक न फूंकें या न छुएं।",
      "20 मिनट से अधिक खून बहने या नाक टेढ़ी होने पर डॉक्टर को दिखाएं।"
    ],
    warning: "सिर पीछे झुकाने से खून गले में जा सकता है जिससे दम घुट सकता है।",
    note: "लगातार या भारी रक्तस्राव में तुरंत चिकित्सा लें।"
  },
  {
    id: 52,
    title: "छाती में घाव (आर-पार चोट)",
    icon: "🏥",
    category: "injury",
    description: "छाती में गंभीर चोट जिससे साँस लेने में दिक्कत या फेफड़ा फट सकता है",
    steps: [
      "तुरंत आपातकालीन सेवा को कॉल करें।",
      "यदि कोई वस्तु अंदर फंसी है, तो उसे न निकालें।",
      "घाव को साफ कपड़े से ढकें और तीन किनारों पर टेप लगाएं (हवा निकल सके)।",
      "साँस और नाड़ी की जाँच करें।",
      "व्यक्ति को शांत रखें और हिलाएं नहीं।",
      "साँस लेने में दिक्कत हो तो अर्ध-सीधी स्थिति में बैठाएं।"
    ],
    warning: "फंसी हुई वस्तु निकालना या घाव पूरी तरह सील करना खतरनाक हो सकता है।",
    note: "यह एक आपात स्थिति है — तुरंत चिकित्सा सहायता लें।"
  },
  {
    id: 53,
    title: "डिहाइड्रेशन (निर्जलीकरण)",
    icon: "💧",
    category: "medical",
    description: "शरीर से अधिक पानी और लवण निकल जाने से कमजोरी और चक्कर आना",
    steps: [
      "व्यक्ति को ठंडी जगह पर ले जाएं।",
      "थोड़ा-थोड़ा पानी या ओआरएस देते रहें।",
      "कैफीन या शराब न दें।",
      "कपड़े ढीले करें।",
      "बेहोशी या उल्टी होने पर तुरंत डॉक्टर को दिखाएं।"
    ],
    warning: "गंभीर डिहाइड्रेशन से शॉक या किडनी फेल्योर हो सकता है।",
    note: "थोड़े-थोड़े घूंट बार-बार देना सुरक्षित रहता है।"
  },
  {
    id: 54,
    title: "हीट एक्सॉशन (गर्मी से थकावट)",
    icon: "🌡️",
    category: "environmental",
    description: "अत्यधिक पसीना आने से शरीर में पानी और नमक की कमी होना",
    steps: [
      "व्यक्ति को छायादार या ठंडी जगह पर ले जाएं।",
      "कपड़े ढीले करें और ठंडे गीले कपड़े लगाएं।",
      "पानी या ओआरएस घूंट-घूंट में दें।",
      "व्यक्ति को लिटाकर पैरों को थोड़ा ऊपर करें।",
      "उल्टी या भ्रम होने पर डॉक्टर को बुलाएं।"
    ],
    warning: "उपचार न मिलने पर हीट स्ट्रोक हो सकता है।",
    note: "आराम और पुनर्जलीकरण सबसे महत्वपूर्ण हैं।"
  },
  {
    id: 55,
    title: "कार्बन मोनोऑक्साइड विषाक्तता",
    icon: "☠️",
    category: "poisoning",
    description: "कार्बन मोनोऑक्साइड गैस सांस से अंदर जाने पर शरीर में ऑक्सीजन की कमी होना",
    steps: [
      "व्यक्ति को तुरंत ताज़ी हवा में ले जाएं।",
      "खतरनाक स्थान में खुद न जाएं।",
      "कपड़े ढीले करें।",
      "साँस और नाड़ी की जाँच करें।",
      "जरूरत हो तो सीपीआर करें।",
      "आपातकालीन सेवा को कॉल करें।"
    ],
    warning: "संकीर्ण स्थान में बिना सुरक्षा के दोबारा प्रवेश न करें।",
    note: "CO गैस बिना गंध की होती है — घर में CO डिटेक्टर लगाएं।"
  },
  {
    id: 56,
    title: "बिजली से जलना",
    icon: "⚡",
    category: "electricshock",
    description: "बिजली के संपर्क से त्वचा और अंदरूनी ऊतकों का जलना",
    steps: [
      "छूने से पहले बिजली का स्रोत बंद करें।",
      "साँस और नाड़ी की जाँच करें।",
      "आपातकालीन सेवा को कॉल करें।",
      "प्रवेश और निकास घावों को साफ कपड़े से ढकें।",
      "बड़े जलन पर पानी न डालें।",
      "हृदय गति पर नज़र रखें और सीपीआर के लिए तैयार रहें।"
    ],
    warning: "बिजली के झटके से अंदरूनी अंगों को गंभीर नुकसान हो सकता है।",
    note: "ऐसी चोट में हमेशा अस्पताल में जाँच आवश्यक है।"
  },
  {
    id: 57,
    title: "धुआं या गैस का सांस में जाना",
    icon: "💨",
    category: "breathing",
    description: "आग या जहरीली गैस में सांस लेने से फेफड़ों को नुकसान होना",
    steps: [
      "व्यक्ति को तुरंत ताज़ी हवा में ले जाएं।",
      "साँस और नाड़ी की जाँच करें।",
      "कपड़े ढीले करें।",
      "यदि साँस नहीं ले रहा है तो सीपीआर शुरू करें।",
      "आपातकालीन सेवा को कॉल करें।",
      "यदि संभव हो तो व्यक्ति को सीधा बैठाएं।"
    ],
    warning: "धुएं के कारण वायुमार्ग सूज सकता है — देरी न करें।",
    note: "लक्षण हल्के दिखें तब भी डॉक्टर को दिखाएं।"
  },
  {
    id: 58,
    title: "कुत्ते का काटना",
    icon: "🐕",
    category: "bites",
    description: "कुत्ते के काटने से त्वचा पर गहरा घाव या संक्रमण होना",
    steps: [
      "घाव को साबुन और पानी से कम से कम 5 मिनट धोएं।",
      "हल्का दबाव देकर खून रोकें।",
      "एंटीसेप्टिक लगाकर पट्टी करें।",
      "रेबीज़ और टिटनेस के टीके के लिए डॉक्टर को दिखाएं।",
      "संक्रमण के लक्षणों पर नज़र रखें।"
    ],
    warning: "कुत्ते के काटने से रेबीज़ और गंभीर संक्रमण का खतरा रहता है।",
    note: "जरूरत पड़ने पर स्थानीय प्रशासन को सूचना दें।"
  },
  {
    id: 59,
    title: "जेलीफिश का डंक",
    icon: "🌊",
    category: "bites",
    description: "समुद्र में जेलीफिश के स्पर्श से त्वचा में दर्द या जलन होना",
    steps: [
      "क्षेत्र को समुद्री पानी से धोएं (मीठे पानी से नहीं)।",
      "टेंटेकल्स को चिमटी या दस्ताने से हटाएं।",
      "20 मिनट तक गुनगुने पानी में डुबोएं।",
      "कुछ प्रजातियों के लिए सिरका लगाएं।",
      "तेज़ दर्द या एलर्जी पर डॉक्टर को दिखाएं।"
    ],
    warning: "मीठे पानी से धोने या रगड़ने से ज़हर सक्रिय हो सकता है।",
    note: "विभिन्न जेलीफिश के लिए अलग इलाज आवश्यक हो सकता है।"
  },
  {
    id: 60,
    title: "गर्म पानी या भाप से जलना (स्कॉल्ड बर्न)",
    icon: "♨️",
    category: "burns",
    description: "गर्म तरल या भाप से त्वचा का जलना",
    steps: [
      "जले हुए हिस्से को 20 मिनट तक ठंडे पानी से धोएं।",
      "कसे हुए कपड़े या गहने हटा दें।",
      "बर्फ या क्रीम न लगाएं।",
      "साफ, नॉन-स्टिक पट्टी से ढकें।",
      "बड़ी या छाले वाली जलन पर तुरंत डॉक्टर को दिखाएं।"
    ],
    warning: "छाले न फोड़ें और टूथपेस्ट न लगाएं।",
    note: "जलन को तुरंत ठंडा करना दर्द और नुकसान कम करता है।"
  }
];


        // --- Kannada Emergency Data (Translated Examples) ---
        const emergencies_kn = [
  {
    id: 1,
    title: "ಸಿಪಿಆರ್ (ಹೃದಯ ನಿಲುಗಡೆ)",
    icon: "❤️",
    category: "cardiac",
    description: "ಹೃದಯ ನಿಂತಾಗ ಜೀವ ಉಳಿಸುವ ತಂತ್ರ",
    steps: [
      "ಪ್ರದೇಶ ಸುರಕ್ಷಿತವಾಗಿದೆಯೆಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
      "ವ್ಯಕ್ತಿಯನ್ನು ಹೆಗಲಿಗೆ ತಟ್ಟಿ ಅಥವಾ ಕೂಗಿ ಪ್ರತಿಕ್ರಿಯೆ ಪರೀಕ್ಷಿಸಿ.",
      "ತಕ್ಷಣ ತುರ್ತು ಸೇವೆ (112/108) ಕರೆ ಮಾಡಿ.",
      "ವ್ಯಕ್ತಿಯನ್ನು ಬೆನ್ನಿನ ಮೇಲೆ ಹಾಸಿಸಿ.",
      "ತಲೆಯನ್ನು ಹಿಂದುಕ್ಕೆ ತೂಗಿ ಮತ್ತು ತೋಳು ಎತ್ತಿ ಉಸಿರಿನ ದಾರಿ ತೆರೆಯಿರಿ.",
      "ಒಂದು ಕೈಯನ್ನು ಎದೆ ಮಧ್ಯದಲ್ಲಿ ಇಟ್ಟು, ಮತ್ತೊಂದು ಕೈಯಿಂದ ಒತ್ತಡ ನೀಡಿ.",
      "2 ಇಂಚು ಆಳಕ್ಕೆ ಬಲವಾಗಿ ಒತ್ತಿರಿ.",
      "ನಿಮಿಷಕ್ಕೆ 100–120 ಒತ್ತಡ ನೀಡಿ.",
      "ತರಬೇತಿ ಪಡೆದಿದ್ದರೆ 2 ಉಸಿರಾಟ ನೀಡಿ.",
      "ಸಹಾಯ ಬರುವವರೆಗೂ 30 ಒತ್ತಡ + 2 ಉಸಿರಾಟದ ಚಕ್ರ ಮುಂದುವರಿಸಿ."
    ],
    warning: "ಚೇತನವಿರುವ ವ್ಯಕ್ತಿಗೆ ಸಿಪಿಆರ್ ಮಾಡಬೇಡಿ. ತರಬೇತಿ ಇಲ್ಲದಿದ್ದರೆ ಕೇವಲ ಎದೆ ಒತ್ತಡ ನೀಡಿ.",
    note: "ಜ್ಞಾಪಕದಲ್ಲಿರಲಿ: ಬಲವಾಗಿ ಒತ್ತಿ, ವೇಗವಾಗಿ ಒತ್ತಿ, ನಿಲ್ಲಬೇಡಿ!"
  },
  {
    id: 2,
    title: "ಉಸಿರಾಟ ತಡೆ (ಹೈಮ್ಲಿಚ್ ವಿಧಾನ)",
    icon: "🤐",
    category: "breathing",
    description: "ಯಾರಾದರೂ ಉಸಿರಾಟ ತಡೆಗೊಂಡಾಗ ನೆರವು ನೀಡುವ ವಿಧಾನ",
    steps: [
      "‘ನಿಮಗೆ ಉಸಿರಾಟ ತಡೆ ಆಗಿದೆಯೆ?’ ಎಂದು ಕೇಳಿ.",
      "ಹಿಂದಿನಿಂದ ನಿಂತು ಸಹಾಯ ಮಾಡಲು ಸಿದ್ಧರಾಗಿ.",
      "ಒಂದು ಕೈಯನ್ನು ಮುಷ್ಟಿಯಾಗಿ ಮಾಡಿ ನಾಭಿಯ ಮೇಲಿಡಿ.",
      "ಇನ್ನೊಂದು ಕೈಯಿಂದ ಮುಷ್ಟಿಯನ್ನು ಹಿಡಿದು ತೀವ್ರವಾಗಿ ಮೇಲಕ್ಕೆ ಒತ್ತಿರಿ.",
      "ವಸ್ತು ಹೊರಬರುವವರೆಗೆ ಪುನರಾವರ್ತಿಸಿ.",
      "ಬೇಹೋಷಾದರೆ ಸಿಪಿಆರ್ ಪ್ರಾರಂಭಿಸಿ ಮತ್ತು ಬಾಯಿಯೊಳಗೆ ವಸ್ತು ತಪಾಸಿಸಿ."
    ],
    warning: "1 ವರ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ ವಯಸ್ಸಿನ ಶಿಶುಗಳಿಗೆ ಹಿಂಬದಿಯ ತಟ್ಟೆಗಳು ಮತ್ತು ಎದೆ ಒತ್ತಡ ನೀಡಿ.",
    note: "ವ್ಯಕ್ತಿಯು ಬಲವಾಗಿ ಕೆಮ್ಮಬಲ್ಲರೆ, ಕೆಮ್ಮಲು ಉತ್ತೇಜಿಸಿ."
  },
  {
    id: 3,
    title: "ಭಾರಿ ರಕ್ತಸ್ರಾವ",
    icon: "🩸",
    category: "bleeding",
    description: "ಜೀವಕ್ಕೆ ಅಪಾಯಕಾರಿಯಾದ ರಕ್ತಸ್ರಾವವನ್ನು ನಿಯಂತ್ರಿಸುವುದು",
    steps: [
      "ನಿಮ್ಮ ಸುರಕ್ಷತೆಯನ್ನು ಖಚಿತಪಡಿಸಿ — ಲಭ್ಯವಿದ್ದರೆ ಕೈಗವಸು ಧರಿಸಿ.",
      "ತಕ್ಷಣ ತುರ್ತು ಸೇವೆಗೆ ಕರೆ ಮಾಡಿ.",
      "ಶುದ್ಧ ಬಟ್ಟೆಯಿಂದ ಗಾಯದ ಮೇಲೆ ನೇರ ಒತ್ತಡ ನೀಡಿ.",
      "10–15 ನಿಮಿಷಗಳ ಕಾಲ ಒತ್ತಡ ಕಾಯ್ದುಕೊಳ್ಳಿ.",
      "ಬಟ್ಟೆ ತೋಯಿದರೆ ಹೊಸ ಬಟ್ಟೆ ಇಡಿ, ಹಳೆಯದನ್ನು ತೆಗೆಯಬೇಡಿ.",
      "ಸಾಧ್ಯವಾದರೆ ಗಾಯಗೊಂಡ ಅಂಗವನ್ನು ಹೃದಯಕ್ಕಿಂತ ಮೇಲೆ ಎತ್ತಿ.",
      "ರಕ್ತಸ್ರಾವ ಕಡಿಮೆಯಾದ ಬಳಿಕ ಪಟ್ಟಿ ಬಿಗಿಯಾಗಿ ಕಟ್ಟಿ.",
      "ನಿಲ್ಲದಿದ್ದರೆ ಗಾಯದ ಮೇಲೆ ಟೂರ್‌ನಿಕೆಟ್ ಇಡಿ ಮತ್ತು ಸಮಯ ದಾಖಲಿಸಿ."
    ],
    warning: "ಟೂರ್‌ನಿಕೆಟ್ ಕೊನೆಯ ಮಾರ್ಗವಾಗಿರಲಿ, ತಪ್ಪಾಗಿ ಬಳಸಿದರೆ ಅಪಾಯವಾಗಬಹುದು.",
    note: "ಗಾಯದೊಳಗೆ ಸಿಲುಕಿದ ವಸ್ತುವನ್ನು ತೆಗೆಯಬೇಡಿ."
  },
  {
    id: 4,
    title: "ಮೂಳೆ ಮುರಿತ (ಫ್ರ್ಯಾಕ್ಚರ್)",
    icon: "🦴",
    category: "injury",
    description: "ಮೂಳೆ ಮುರಿದು ನೋವು ಮತ್ತು ಊತ ಉಂಟಾಗುವುದು",
    steps: [
      "ವ್ಯಕ್ತಿಯನ್ನು ಸಾಧ್ಯವಾದಷ್ಟು ಶಾಂತವಾಗಿ ಇರಿಸಿ.",
      "ಗಾಯಗೊಂಡ ಭಾಗವನ್ನು ಚಲಿಸಬೇಡಿ.",
      "ಒಳೆಯ ಹಾಳೆ ಅಥವಾ ಬಟ್ಟೆಯಿಂದ ಸ್ಥಿರಗೊಳಿಸಿ (ಸ್ಪ್ಲಿಂಟ್ ಮಾಡಿ).",
      "ತಣ್ಣೀರಿನ ಬಟ್ಟೆ ಅಥವಾ ಐಸ್ ಪ್ಯಾಕ್ ಇಡಿ.",
      "ರಕ್ತಸ್ರಾವ ಇದ್ದರೆ ನೇರ ಒತ್ತಡ ನೀಡಿ.",
      "ತಕ್ಷಣ ತುರ್ತು ವೈದ್ಯಕೀಯ ನೆರವು ಪಡೆಯಿರಿ."
    ],
    warning: "ಹೊರಗೆ ಕಾಣುವ ಮೂಳೆ ತುಂಡುಗಳನ್ನು ಒಳಕ್ಕೆ ತಳ್ಳಬೇಡಿ.",
    note: "ಗಂಭೀರ ಫ್ರ್ಯಾಕ್ಚರ್‌ಗೆ ತುರ್ತು ಚಿಕಿತ್ಸೆ ಅಗತ್ಯ."
  },
  {
    id: 5,
    title: "ಬರ್ನ್ (ಬೆಂಕಿ ಸುಡುವ ಗಾಯ)",
    icon: "🔥",
    category: "burns",
    description: "ಬೆಂಕಿ ಅಥವಾ ಬಿಸಿ ದ್ರವದಿಂದ ಚರ್ಮ ಸುಡುವುದು",
    steps: [
      "ಗಾಯಗೊಂಡ ಸ್ಥಳವನ್ನು 20 ನಿಮಿಷ ತಣ್ಣೀರಿನಲ್ಲಿ ತೊಳೆಯಿರಿ.",
      "ಕಟ್ಟಿದ ಬಟ್ಟೆ ಮತ್ತು ಆಭರಣ ತೆಗೆಯಿರಿ.",
      "ಬಣ್ಣದ ಕ್ರೀಮ್ ಅಥವಾ ಪೇಸ್ಟ್ ಬಳಸದಿರಿ.",
      "ಶುದ್ಧ, ನಾನ್-ಸ್ಟಿಕ್ ಪಟ್ಟಿಯಿಂದ ಮುಚ್ಚಿರಿ.",
      "ಬೃಹತ್ ಸುಡಿಗೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ."
    ],
    warning: "ಬುಬುಳಗಳನ್ನು ಒಡೆಸಬೇಡಿ ಅಥವಾ ಹಲ್ಲು ಪೇಸ್ಟ್ ಹಚ್ಚಬೇಡಿ.",
    note: "ತಕ್ಷಣ ತಣ್ಣೀರಿನಲ್ಲಿ ತೊಳೆಯುವುದು ನೋವು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ."
  },
  {
    id: 6,
    title: "ಉಸಿರಾಟ ನಿಲ್ಲುವಿಕೆ",
    icon: "😮‍💨",
    category: "breathing",
    description: "ವ್ಯಕ್ತಿ ಉಸಿರಾಟ ನಿಲ್ಲಿಸಿದಾಗ ಕೈಗೊಳ್ಳಬೇಕಾದ ಕ್ರಮಗಳು",
    steps: [
      "ತಕ್ಷಣ ತುರ್ತು ಸೇವೆಗೆ ಕರೆ ಮಾಡಿ.",
      "ಸಿರಸ್ತೆ ಹಿಂದುಕ್ಕೆ ತೂಗಿ ಉಸಿರಿನ ದಾರಿ ತೆರೆಯಿರಿ.",
      "ಉಸಿರಾಟವಿಲ್ಲದಿದ್ದರೆ ಸಿಪಿಆರ್ ಪ್ರಾರಂಭಿಸಿ.",
      "ಪ್ರತಿ 30 ಒತ್ತಡದ ನಂತರ 2 ಉಸಿರಾಟ ನೀಡಿ.",
      "ಸಹಾಯ ಬರುವವರೆಗೂ ಮುಂದುವರಿಸಿ."
    ],
    warning: "ತರಬೇತಿ ಇಲ್ಲದಿದ್ದರೆ ಕೇವಲ ಎದೆ ಒತ್ತಡ ನೀಡಿ.",
    note: "ಉಸಿರಾಟ ಪುನಃ ಪ್ರಾರಂಭವಾದರೆ ಬದಿಯಲ್ಲಿ ಮಲಗಿಸಿ."
  },
  {
    id: 7,
    title: "ಹೀಟ್ ಸ್ಟ್ರೋಕ್ (ಉಷ್ಣಾಘಾತ)",
    icon: "☀️",
    category: "environmental",
    description: "ಅತಿಯಾದ ಬಿಸಿಯಿಂದ ದೇಹದ ಉಷ್ಣಾಂಶ ಹೆಚ್ಚಾಗಿ ಜೀವಕ್ಕೆ ಅಪಾಯ",
    steps: [
      "ವ್ಯಕ್ತಿಯನ್ನು ನೆರಳಿಗೆ ಅಥವಾ ತಂಪಾದ ಸ್ಥಳಕ್ಕೆ ಕರೆದೊಯ್ಯಿರಿ.",
      "ಕಟ್ಟಿದ ಬಟ್ಟೆ ತೆಗೆಯಿರಿ.",
      "ತಣ್ಣೀರಿನ ಬಟ್ಟೆ ಅಥವಾ ಫ್ಯಾನ್ ಬಳಸಿ ದೇಹ ತಂಪಾಗಿಡಿ.",
      "ಸ್ವಲ್ಪಸ್ವಲ್ಪವಾಗಿ ನೀರು ಅಥವಾ ಓಆರ್ಎಸ್ ನೀಡಿ.",
      "ಚೇತನ ಇಲ್ಲದಿದ್ದರೆ ಏನನ್ನೂ ಬಾಯಿಯಿಂದ ಕೊಡಬೇಡಿ.",
      "ತಕ್ಷಣ ತುರ್ತು ವೈದ್ಯಕೀಯ ಸಹಾಯ ಪಡೆಯಿರಿ."
    ],
    warning: "ವಿಳಂಬ ಅಪಾಯಕಾರಿಯಾಗಿದೆ — ತಕ್ಷಣ ನೆರವು ಪಡೆಯಿರಿ.",
    note: "ತಂಪು ಮಾಡುವುದು ಜೀವ ಉಳಿಸುವ ಪ್ರಮುಖ ಕ್ರಮ."
  },
  {
    id: 8,
    title: "ಹೈಪೊಥರ್ಮಿಯಾ (ತೀವ್ರ ಚಳಿ)",
    icon: "🥶",
    category: "environmental",
    description: "ದೇಹದ ಉಷ್ಣಾಂಶ ಅತಿ ಕಡಿಮೆಯಾದ ಸ್ಥಿತಿ",
    steps: [
      "ವ್ಯಕ್ತಿಯನ್ನು ಬಿಸಿಯಾದ ಸ್ಥಳಕ್ಕೆ ಕರೆದೊಯ್ಯಿರಿ.",
      "ಒದ್ದೆಯಾದ ಬಟ್ಟೆ ತೆಗೆಯಿರಿ ಮತ್ತು ಒಣ ಬಟ್ಟೆ ಹಾಕಿ.",
      "ಬ್ಲಾಂಕೆಟ್ ಅಥವಾ ಬಿಸಿಯ ಹಾಸು ಇಡಿ.",
      "ಚೇತನವಿದ್ದರೆ ಬಿಸಿ ಪಾನೀಯ ನೀಡಿ.",
      "ಚೇತನ ಇಲ್ಲದಿದ್ದರೆ ಏನನ್ನೂ ಕೊಡಬೇಡಿ.",
      "ತಕ್ಷಣ ವೈದ್ಯಕೀಯ ನೆರವು ಪಡೆಯಿರಿ."
    ],
    warning: "ದೇಹವನ್ನು ತಕ್ಷಣ ಬಿಸಿ ನೀರಿನಲ್ಲಿ ಮುಳುಗಿಸಬೇಡಿ.",
    note: "ನಿಧಾನವಾಗಿ ಬಿಸಿಯಾಗಲು ಸಹಾಯ ಮಾಡಿ."
  },
  {
    id: 9,
    title: "ಬಾವುಟದಿಂದ ಉಗುಳುವಿಕೆ",
    icon: "😵‍💫",
    category: "medical",
    description: "ಆಘಾತದಿಂದ ಅಥವಾ ರಕ್ತದೊತ್ತಡ ಕುಸಿತದಿಂದ ವ್ಯಕ್ತಿ ಉಗುಳುವುದು",
    steps: [
      "ವ್ಯಕ್ತಿಯನ್ನು ಹಾಸಿಸಿ ಕಾಲುಗಳನ್ನು ಮೇಲಕ್ಕೆ ಎತ್ತಿ.",
      "ಬಟ್ಟೆ ಸಡಿಲಿಸಿ.",
      "ಉಸಿರಾಟ ಮತ್ತು ನಾಡಿ ಪರೀಕ್ಷಿಸಿ.",
      "ಹೊಶಕ್ಕೆ ಬಂದ ನಂತರ ನೀರು ನೀಡಿ.",
      "ಪುನಃ ಪುನಃ ಆಗುತ್ತಿದ್ದರೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ."
    ],
    warning: "ಉಗುಳುವಾಗ ಬಲದಿಂದ ಎಬ್ಬಿಸಬೇಡಿ.",
    note: "ಸಾಮಾನ್ಯವಾಗಿ ತಕ್ಷಣ ಚೇತರಿಸಿಕೊಳ್ಳುತ್ತಾರೆ."
  },
  {
    id: 10,
    title: "ಆಸ್ತಮಾ ದಾಳಿ",
    icon: "💨",
    category: "breathing",
    description: "ಉಸಿರಾಟದ ಮಾರ್ಗ ಕಿರಿದು ಉಸಿರಾಟ ಕಷ್ಟವಾಗುವುದು",
    steps: [
      "ವ್ಯಕ್ತಿಯನ್ನು ನೇರವಾಗಿ ಕುಳ್ಳಿರಿಸಿ ಮತ್ತು ಶಾಂತಗೊಳಿಸಿ.",
      "ಇನ್ಹೇಲರ್ ಇದ್ದರೆ ಬಳಸಲು ಸಹಾಯ ಮಾಡಿ.",
      "ಉಸಿರಾಟ ನಿಧಾನ ಮತ್ತು ಆಳವಾಗಿ ಮಾಡಿಸಲು ಉತ್ತೇಜಿಸಿ.",
      "ಬೇಗೆ ಉತ್ತಮವಾಗದಿದ್ದರೆ ತುರ್ತು ಸೇವೆಗೆ ಕರೆ ಮಾಡಿ."
    ],
    warning: "ಉಸಿರಾಟ ತೀವ್ರವಾಗಿ ಕಷ್ಟವಾಗಿದರೆ ವಿಳಂಬ ಮಾಡಬೇಡಿ.",
    note: "ಇನ್ಹೇಲರ್ ಹತ್ತಿರದಲ್ಲಿರಿಸುವುದು ಜೀವ ಉಳಿಸುತ್ತದೆ."
  },
    {
    id: 11,
    title: "ಹಾವು ಕಚ್ಚುವುದು",
    icon: "🐍",
    category: "bites",
    description: "ವಿಷಕಾರಿ ಹಾವು ಕಚ್ಚಿದಾಗ ತುರ್ತು ಕ್ರಮಗಳು",
    steps: [
      "ವ್ಯಕ್ತಿಯನ್ನು ಶಾಂತಗೊಳಿಸಿ ಮತ್ತು ಚಲಿಸದಂತೆ ಇರಿಸಿ.",
      "ಕಚ್ಚಿದ ಅಂಗವನ್ನು ಹೃದಯ ಮಟ್ಟಕ್ಕಿಂತ ಕೆಳಗೆ ಇಡಿ.",
      "ಬಿಗಿಯಾದ ಉಂಗುರ ಅಥವಾ ಬಟ್ಟೆ ತೆಗೆಯಿರಿ.",
      "ಕಚ್ಚಿದ ಸ್ಥಳವನ್ನು ಕತ್ತರಿಸಬೇಡಿ ಅಥವಾ ವಿಷ ಚುಸಬೇಡಿ.",
      "ಸಾಧ್ಯವಾದರೆ ಹಾವಿನ ಬಣ್ಣ ಮತ್ತು ಆಕಾರ ನೆನಪಿಡಿ.",
      "ತಕ್ಷಣ ತುರ್ತು ವೈದ್ಯಕೀಯ ಸಹಾಯ ಪಡೆಯಿರಿ.",
      "ಟೂರ್‌ನಿಕೆಟ್ ಬಳಸಬೇಡಿ."
    ],
    warning: "ವಿಷ ಚುಸುವುದು ಅಥವಾ ಹಾಲಿಡುವುದು ಅಪಾಯಕಾರಿಯಾಗಿದೆ.",
    note: "ತಕ್ಷಣ ಆಸ್ಪತ್ರೆ ತಲುಪುವುದು ಮುಖ್ಯ."
  },
  {
    id: 12,
    title: "ಕುಟುಕು ಅಥವಾ ಕೀಟದ ಕಚ್ಚು",
    icon: "🐝",
    category: "bites",
    description: "ಮೂಳೆ ಅಥವಾ ಕೀಟದ ಕಚ್ಚಿನಿಂದ ಉಂಟಾಗುವ ಊತ ಮತ್ತು ನೋವು",
    steps: [
      "ಸ್ಟಿಂಗ್ ಕಂಡುಬಂದರೆ ನಾಜೂಕಾಗಿ ತೆಗೆಯಿರಿ.",
      "ತಣ್ಣೀರಿನ ಬಟ್ಟೆ ಅಥವಾ ಐಸ್ ಪ್ಯಾಕ್ ಇಡಿ.",
      "ಸೋಡಾ ಅಥವಾ ಅಲೋವೆರಾ ಹಚ್ಚಬಹುದು.",
      "ಅಲರ್ಜಿ ಇದ್ದರೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
      "ತೀವ್ರ ಉಸಿರಾಟದ ಕಷ್ಟ ಇದ್ದರೆ ತುರ್ತು ಸಹಾಯ ಪಡೆಯಿರಿ."
    ],
    warning: "ಸ್ಟಿಂಗ್ ಅನ್ನು ಒತ್ತುವುದು ಅಥವಾ ಕತ್ತರಿಸುವುದು ಬೇಡ.",
    note: "ಅಲರ್ಜಿ ಇದ್ದವರಿಗೆ ಇದು ಜೀವಾಪಾಯಕರಾಗಬಹುದು."
  },
  {
    id: 13,
    title: "ಮೂಳೆ ಸ್ಥಳಚ್ಯುತಿ (ಡಿಸ್ಲೊಕೇಶನ್)",
    icon: "💪",
    category: "injury",
    description: "ಮೂಳೆ ಜೋಡಿನ ಸ್ಥಾನ ಬದಲಾಗುವುದು",
    steps: [
      "ಗಾಯಗೊಂಡ ಭಾಗವನ್ನು ಚಲಿಸಬೇಡಿ.",
      "ಬಟ್ಟೆಯಿಂದ ಅಥವಾ ಸ್ಪ್ಲಿಂಟ್‌ನಿಂದ ಸ್ಥಿರಗೊಳಿಸಿ.",
      "ತಣ್ಣೀರಿನ ಪ್ಯಾಕ್ ಇಡಿ.",
      "ವ್ಯಕ್ತಿಯನ್ನು ವೈದ್ಯಕೀಯ ಕೇಂದ್ರಕ್ಕೆ ಕರೆದೊಯ್ಯಿರಿ."
    ],
    warning: "ಮೂಳೆಯನ್ನು ಸ್ವತಃ ಸರಿಸಲು ಪ್ರಯತ್ನಿಸಬೇಡಿ.",
    note: "ಇದು ಫ್ರ್ಯಾಕ್ಚರ್ ಜೊತೆಗೆ ಉಂಟಾಗಿರಬಹುದು."
  },
  {
    id: 14,
    title: "ತಲೆ ಗಾಯ",
    icon: "🧠",
    category: "injury",
    description: "ತೀವ್ರ ಬಿದ್ದುವುದು ಅಥವಾ ಹೊಡೆತದಿಂದ ತಲೆಗೆ ಗಾಯ",
    steps: [
      "ವ್ಯಕ್ತಿಯನ್ನು ಚಲಿಸದಂತೆ ಇರಿಸಿ.",
      "ರಕ್ತಸ್ರಾವ ಇದ್ದರೆ ಶುದ್ಧ ಬಟ್ಟೆಯಿಂದ ಒತ್ತಡ ನೀಡಿ.",
      "ಜ್ಞಾನ ಕಳೆದುಕೊಂಡರೆ ಉಸಿರಾಟ ಮತ್ತು ನಾಡಿ ಪರೀಕ್ಷಿಸಿ.",
      "ಓಕರಿ ಆಗದಂತೆ ಬದಿಯಲ್ಲಿ ಮಲಗಿಸಿ.",
      "ತಕ್ಷಣ ತುರ್ತು ಸೇವೆಗೆ ಕರೆ ಮಾಡಿ."
    ],
    warning: "ತಲೆ ಗಾಯದ ನಂತರ ನಿದ್ರೆಗೆ ಬಿಡಬೇಡಿ ಅಥವಾ ಗಮನ ತಪ್ಪಿಸಬೇಡಿ.",
    note: "ಹೊರಗೆ ಚಿಕ್ಕ ಗಾಯವಾದರೂ ಒಳಗೆ ಗಂಭೀರ ಗಾಯ ಇರಬಹುದು."
  },
  {
    id: 15,
    title: "ಮೂಗಿನ ರಕ್ತಸ್ರಾವ",
    icon: "👃",
    category: "injury",
    description: "ಮೂಗಿನಿಂದ ರಕ್ತ ಹರಿಯುವುದು",
    steps: [
      "ನೇರವಾಗಿ ಕುಳಿತು ತಲೆಯನ್ನು ಮುಂದೆ ತಗ್ಗಿಸಿ.",
      "ಮೂಗಿನ ಮೃದುವಾದ ಭಾಗವನ್ನು 10 ನಿಮಿಷ ಒತ್ತಿರಿ.",
      "ಮೂಗು ಮತ್ತು ಗಲ್ಲದ ಮೇಲೆ ತಣ್ಣೀರಿನ ಬಟ್ಟೆ ಇಡಿ.",
      "ಬಾಯಿ ಮೂಲಕ ಉಸಿರಾಡಿ.",
      "ರಕ್ತ ನಿಂತ ನಂತರ ಮೂಗು ಫುಕ್ಕಿಸಬೇಡಿ.",
      "20 ನಿಮಿಷಕ್ಕಿಂತ ಹೆಚ್ಚು ರಕ್ತ ಹರಿದರೆ ವೈದ್ಯರನ್ನು ಕರೆ ಮಾಡಿ."
    ],
    warning: "ತಲೆಯನ್ನು ಹಿಂದಕ್ಕೆ ತಗ್ಗಿಸಬೇಡಿ, ರಕ್ತ ಗಂಟಲಿಗೆ ಹೋಗಬಹುದು.",
    note: "ಗಂಭೀರ ಅಥವಾ ಪುನಃ ಪುನಃ ಉಂಟಾದರೆ ವೈದ್ಯಕೀಯ ನೆರವು ಪಡೆಯಿರಿ."
  },
  {
    id: 16,
    title: "ಅಂಗ ಕಡಿಯುವುದು",
    icon: "🦵",
    category: "injury",
    description: "ಅಪಘಾತದಲ್ಲಿ ಕೈ ಅಥವಾ ಕಾಲು ಭಾಗ ಕಡಿದು ಹೋಗುವುದು",
    steps: [
      "ರಕ್ತಸ್ರಾವ ತಡೆಯಲು ನೇರ ಒತ್ತಡ ನೀಡಿ.",
      "ಕಡಿದ ಭಾಗವನ್ನು ಶುದ್ಧ ಬಟ್ಟೆಯಲ್ಲಿ ಮಡಸಿ ಪ್ಲಾಸ್ಟಿಕ್ ಚೀಲದಲ್ಲಿ ಇಡಿ.",
      "ಅದನ್ನು ಐಸ್ ಇರುವ ಮತ್ತೊಂದು ಚೀಲದಲ್ಲಿ ಇಡಿ.",
      "ತಕ್ಷಣ ವೈದ್ಯಕೀಯ ಸಹಾಯ ಪಡೆಯಿರಿ.",
      "ವ್ಯಕ್ತಿಯನ್ನು ಶಾಕ್‌ನಿಂದ ತಪ್ಪಿಸಲು ಬಿಸಿ ಇಡಿ."
    ],
    warning: "ಕಡಿದ ಭಾಗವನ್ನು ನೇರವಾಗಿ ಐಸ್‌ನಲ್ಲಿ ಇಡಬೇಡಿ.",
    note: "ಶೀಘ್ರ ಚಿಕಿತ್ಸೆ limb ಉಳಿಸಬಹುದು."
  },
  {
    id: 17,
    title: "ಮೂಳೆ ಅಥವಾ ಸ್ನಾಯು ಎಳೆತ (ಸ್ಪ್ರೇನ್/ಸ್ಟ್ರೇನ್)",
    icon: "🦶",
    category: "injury",
    description: "ಅತಿ ಹೆಚ್ಚು ಎಳೆಯುವುದರಿಂದ ಸ್ನಾಯು ಅಥವಾ ಲಿಗಮೆಂಟ್ ಗಾಯಗೊಳ್ಳುವುದು",
    steps: [
      "R.I.C.E ವಿಧಾನ ಅನುಸರಿಸಿ — ವಿಶ್ರಾಂತಿ, ಐಸ್, ಒತ್ತಡ, ಎತ್ತುವುದು.",
      "ಪ್ರತಿ 2–3 ಗಂಟೆಗೆ 15 ನಿಮಿಷ ಐಸ್ ಇಡಿ.",
      "ಇಲಾಸ್ಟಿಕ್ ಬ್ಯಾಂಡ್‌ನಿಂದ ಸಡಿಲವಾಗಿ ಕಟ್ಟಿ.",
      "ಅಂಗವನ್ನು ಹೃದಯಕ್ಕಿಂತ ಮೇಲೆ ಇಡಿ.",
      "ದೂರ ಹೋಗದ ನೋವಿಗೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ."
    ],
    warning: "ಗಂಭೀರ ಸ್ಪ್ರೇನ್‌ನಲ್ಲಿ ಮೂಳೆ ಮುರಿತ ಇರಬಹುದು.",
    note: "ಒತ್ತಡ ತುಂಬಾ ಬಿಗಿಯಾಗಬಾರದು."
  },
  {
    id: 18,
    title: "ಶಾಕ್ (ಆಘಾತ ಸ್ಥಿತಿ)",
    icon: "😨",
    category: "medical",
    description: "ರಕ್ತ ಹರಿವು ಕುಸಿದಾಗ ಜೀವಕ್ಕೆ ಅಪಾಯ ಉಂಟಾಗುವುದು",
    steps: [
      "ವ್ಯಕ್ತಿಯನ್ನು ಹಾಸಿಸಿ ಕಾಲುಗಳನ್ನು ಮೇಲಕ್ಕೆ ಎತ್ತಿ.",
      "ತಣ್ಣೀರಿನಲ್ಲಿ ಇರಬೇಡಿ — ಬಿಸಿ ಇಡಿ.",
      "ಉಸಿರಾಟ ಮತ್ತು ನಾಡಿ ಪರಿಶೀಲಿಸಿ.",
      "ತುರ್ತು ಸೇವೆಗೆ ಕರೆ ಮಾಡಿ.",
      "ಆಹಾರ ಅಥವಾ ನೀರು ಕೊಡಬೇಡಿ."
    ],
    warning: "ಶಾಕ್ ಜೀವಾಪಾಯಕರಾಗಿದೆ — ತಕ್ಷಣ ಕ್ರಮ ಅಗತ್ಯ.",
    note: "ಶಾಂತ ವಾತಾವರಣದಲ್ಲಿ ಇರಿಸಿ."
  },
  {
    id: 19,
    title: "ಬೇಸತ್ತು ಹೋಗುವುದು (ಹೀಟ್ ಎಕ್ಸ್ಹಾಸ್ಷನ್)",
    icon: "🌡️",
    category: "environmental",
    description: "ಬಿಸಿಯ ಹವಾಮಾನದಲ್ಲಿ ದೇಹದ ಉಷ್ಣಾಂಶ ಹೆಚ್ಚಾಗಿ ಬೇಸರ ಮತ್ತು ದುರ್ಬಲತೆ",
    steps: [
      "ವ್ಯಕ್ತಿಯನ್ನು ನೆರಳಿಗೆ ಕರೆದೊಯ್ಯಿರಿ.",
      "ಕಟ್ಟಿದ ಬಟ್ಟೆ ತೆಗೆಯಿರಿ.",
      "ತಣ್ಣೀರಿನ ಬಟ್ಟೆ ಇಡಿ.",
      "ನೀರು ಅಥವಾ ಓಆರ್ಎಸ್ ನೀಡಿ.",
      "ತುರ್ತು ವೈದ್ಯಕೀಯ ನೆರವು ಪಡೆಯಿರಿ."
    ],
    warning: "ನೋವು, ತಲೆಚಕ್ರ ಅಥವಾ ಬೆವರು ಇಲ್ಲದಿದ್ದರೆ ಹೀಟ್ ಸ್ಟ್ರೋಕ್ ಆಗಿರಬಹುದು.",
    note: "ಶೀಘ್ರ ಕ್ರಮ ಜೀವ ಉಳಿಸುತ್ತದೆ."
  },
  {
    id: 20,
    title: "ಸಕ್ಕರೆ ಕಡಿಮೆಯಾಗುವುದು (ಹೈಪೋಗ್ಲೈಸೀಮಿಯಾ)",
    icon: "🍬",
    category: "medical",
    description: "ರಕ್ತದಲ್ಲಿನ ಸಕ್ಕರೆ ಪ್ರಮಾಣ ತೀವ್ರವಾಗಿ ಕಡಿಮೆಯಾಗುವುದು",
    steps: [
      "ವ್ಯಕ್ತಿಯು ಚೇತನದಲ್ಲಿದ್ದರೆ ಸಕ್ಕರೆ ಅಥವಾ ಸಿಹಿ ಪಾನೀಯ ನೀಡಿ.",
      "10 ನಿಮಿಷದ ನಂತರ ಲಕ್ಷಣ ಪರೀಕ್ಷಿಸಿ.",
      "ಅವರ ಸ್ಥಿತಿ ಸುಧಾರಿಸದಿದ್ದರೆ ಮತ್ತೆ ಸಿಹಿ ನೀಡಿ.",
      "ಬೇಹೋಷ ಇದ್ದರೆ ಬಾಯಿಯಿಂದ ಏನನ್ನೂ ಕೊಡಬೇಡಿ.",
      "ತುರ್ತು ವೈದ್ಯರನ್ನು ಕರೆ ಮಾಡಿ."
    ],
    warning: "ಬೇಹೋಷ ವ್ಯಕ್ತಿಗೆ ತಿನ್ನಲು ಕೊಡಬೇಡಿ.",
    note: "ತ್ವರಿತ ಕ್ರಮದಿಂದ ಜೀವ ಉಳಿಸಬಹುದು."
  },
  {
    id: 21,
    title: "ಕಣ್ಣು ಗಾಯ",
    icon: "👁️",
    category: "injury",
    description: "ಧೂಳು, ರಸಾಯನ ಅಥವಾ ಹೊಡೆತದಿಂದ ಕಣ್ಣಿಗೆ ಹಾನಿಯಾಗುವುದು",
    steps: [
      "ಕಣ್ಣನ್ನು ಒರೆಸಬೇಡಿ ಅಥವಾ ಒತ್ತಬೇಡಿ.",
      "ವಸ್ತು ಕಂಡುಬಂದರೆ ಶುದ್ಧ ನೀರಿನಿಂದ ತೊಳೆಯಿರಿ.",
      "ಬ್ಲಿಂಕ್ ಮಾಡುವ ಮೂಲಕ ಸಣ್ಣ ಕಣಗಳನ್ನು ತೆಗೆದುಹಾಕಿ.",
      "ಶುದ್ಧ ಬಟ್ಟೆ ಅಥವಾ ಕಣ್ಣು ಕವಚದಿಂದ ಮುಚ್ಚಿರಿ.",
      "ತಕ್ಷಣ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
      "ಕಣ್ಣಿನ ಮೇಲೆ ಒತ್ತಡ ಕೊಡಬೇಡಿ.",
      "ಸಾಧ್ಯವಾದರೆ ಲೆನ್ಸ್ ತೆಗೆದುಹಾಕಿ.",
      "ವ್ಯಕ್ತಿಯನ್ನು ಶಾಂತವಾಗಿ ಇರಿಸಿ."
    ],
    warning: "ಕಣ್ಣು ಗಾಯ ಸ್ಥಾಯಿ ಹಾನಿಗೆ ಕಾರಣವಾಗಬಹುದು.",
    note: "ಕಣ್ಣಿನೊಳಗೆ ಸಿಲುಕಿದ ವಸ್ತು ತೆಗೆಯಲು ಪ್ರಯತ್ನಿಸಬೇಡಿ."
  },
  {
    id: 22,
    title: "ಕತ್ತರಿಕೆ ಮತ್ತು ಸ್ಕ್ರಾಚ್",
    icon: "🩹",
    category: "injury",
    description: "ಚರ್ಮ ಕತ್ತರಿಸುವುದು ಅಥವಾ ಸಣ್ಣ ಗಾಯ",
    steps: [
      "ಗಾಯ ಮುಟ್ಟುವ ಮೊದಲು ಕೈ ತೊಳೆಯಿರಿ.",
      "ಶುದ್ಧ ನೀರಿನಿಂದ ಗಾಯ ತೊಳೆಯಿರಿ.",
      "ಶುದ್ಧ ಬಟ್ಟೆಯಿಂದ ಒತ್ತಡ ನೀಡಿ.",
      "ಆಂಟಿಸೆಪ್ಟಿಕ್ ಕ್ರೀಮ್ ಹಚ್ಚಿ.",
      "ಸ್ಟೆರೈಲ್ ಪಟ್ಟಿ ಅಥವಾ ಬ್ಯಾಂಡೆಜ್ ಹಾಕಿ.",
      "ಪ್ರತಿ ದಿನ ಪಟ್ಟಿ ಬದಲಾಯಿಸಿ.",
      "ಗಾಯವನ್ನು ಸ್ವಚ್ಛವಾಗಿ ಇಡಿ.",
      "ರಕ್ತ ನಿಲ್ಲದಿದ್ದರೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ."
    ],
    warning: "ಗಂಭೀರ ಗಾಯಕ್ಕೆ ಟೀಟನಸ್ ಅಪಾಯವಿದೆ.",
    note: "ತೀವ್ರ ರಸಾಯನ ಹಚ್ಚಬೇಡಿ."
  },
  {
    id: 23,
    title: "ಮೂಳೆ ಎಳೆತ ಅಥವಾ ನೋವು",
    icon: "🦶",
    category: "injury",
    description: "ಮೂಳೆ ಅಥವಾ ಸ್ನಾಯು ಹೆಚ್ಚು ಎಳೆಯಲ್ಪಟ್ಟ ಸ್ಥಿತಿ",
    steps: [
      "R.I.C.E ವಿಧಾನ ಅನುಸರಿಸಿ — ವಿಶ್ರಾಂತಿ, ಐಸ್, ಒತ್ತಡ, ಎತ್ತರ.",
      "ವಿಶ್ರಾಂತಿ ನೀಡಿ ಮತ್ತು ತೂಕ ಹಾಕಬೇಡಿ.",
      "ಪ್ರತಿ 3 ಗಂಟೆಗೆ 15 ನಿಮಿಷ ಐಸ್ ಇಡಿ.",
      "ಸಡಿಲ ಪಟ್ಟಿ ಹಾಕಿ.",
      "ಅಂಗವನ್ನು ಎತ್ತಿ ಇಡಿ.",
      "ಅಗತ್ಯವಿದ್ದರೆ ನೋವು ನಿವಾರಕ ತೆಗೆದುಕೊಳ್ಳಿ.",
      "ದೀರ್ಘಕಾಲ ನೋವಿದ್ದರೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ."
    ],
    warning: "ಗಂಭೀರ ಗಾಯದಲ್ಲಿ ಮೂಳೆ ಮುರಿತ ಇರಬಹುದು.",
    note: "ಬಲವಂತವಾಗಿ ಚಲಿಸಬೇಡಿ."
  },
  {
    id: 24,
    title: "ಮೂಗಿನಿಂದ ರಕ್ತ ಬರುವುದು",
    icon: "👃",
    category: "injury",
    description: "ಚಳಿ, ಒಣಹವಾ ಅಥವಾ ಗಾಯದಿಂದ ಮೂಗಿನಲ್ಲಿ ರಕ್ತ ಹರಿಯುವುದು",
    steps: [
      "ನೇರವಾಗಿ ಕುಳಿತು ತಲೆಯನ್ನು ಮುಂದೆ ತಗ್ಗಿಸಿ.",
      "ಮೂಗಿನ ಮೃದುವಾದ ಭಾಗವನ್ನು 10 ನಿಮಿಷ ಒತ್ತಿರಿ.",
      "ಮೂಗು ಮತ್ತು ಗಲ್ಲದ ಮೇಲೆ ತಣ್ಣೀರಿನ ಬಟ್ಟೆ ಇಡಿ.",
      "ಮೂಗು ಫುಕ್ಕಿಸಬೇಡಿ ಅಥವಾ ರಗಡಬೇಡಿ.",
      "20 ನಿಮಿಷಕ್ಕೂ ಹೆಚ್ಚು ರಕ್ತ ಬಂದರೆ ವೈದ್ಯರನ್ನು ಕರೆ ಮಾಡಿ."
    ],
    warning: "ತಲೆಯನ್ನು ಹಿಂದಕ್ಕೆ ತಗ್ಗಿಸಬೇಡಿ.",
    note: "ಬಾರಂಬಾರಿ ರಕ್ತಸ್ರಾವ ಗಂಭೀರವಾಗಬಹುದು."
  },
  {
    id: 25,
    title: "ಕಚ್ಚು ಅಥವಾ ಡಂಕು",
    icon: "🐍",
    category: "injury",
    description: "ಪ್ರಾಣಿ ಅಥವಾ ಕೀಟದ ಕಚ್ಚಿನಿಂದ ಉಂಟಾದ ಗಾಯ",
    steps: [
      "ಸೋಪು ಮತ್ತು ನೀರಿನಿಂದ ಗಾಯ ತೊಳೆಯಿರಿ.",
      "ಸ್ಟಿಂಗ್ ಇದ್ದರೆ ನಾಜೂಕಾಗಿ ತೆಗೆಯಿರಿ.",
      "ತಣ್ಣೀರು ಅಥವಾ ಐಸ್ ಇಡಿ.",
      "ಆಂಟಿಸೆಪ್ಟಿಕ್ ಹಚ್ಚಿ.",
      "ಅಲರ್ಜಿ ಲಕ್ಷಣ ಕಂಡರೆ ತುರ್ತು ನೆರವು ಪಡೆಯಿರಿ."
    ],
    warning: "ಹಾವು ಅಥವಾ ವಿಷಕಾರಿ ಕೀಟ ಕಚ್ಚಿದರೆ ತಕ್ಷಣ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
    note: "ವಿಷ ಹೀರಬೇಡಿ ಅಥವಾ ಟೂರ್‌ನಿಕೆಟ್ ಹಾಕಬೇಡಿ."
  },
  {
    id: 26,
    title: "ಮೂಳೆಹುರಿ ಗಾಯ (ಸ್ಪೈನಲ್ ಇಂಜುರಿ)",
    icon: "🦴",
    category: "injury",
    description: "ಮೂಳೆಹುರಿಗೆ ಹೊಡೆತದಿಂದ ಗಾಯ ಅಥವಾ ಅಚಲತೆ ಉಂಟಾಗುವುದು",
    steps: [
      "ವ್ಯಕ್ತಿಯನ್ನು ಚಲಿಸದಂತೆ ಇರಿಸಿ.",
      "ತುರ್ತು ಸೇವೆಗೆ ಕರೆ ಮಾಡಿ.",
      "ತಲೆಯನ್ನು ಸ್ಥಿರವಾಗಿ ಹಿಡಿದುಕೊಳ್ಳಿ.",
      "ಅಪಾಯವಿಲ್ಲದಿದ್ದರೆ ವ್ಯಕ್ತಿಯನ್ನು ಸರಿಸಬೇಡಿ.",
      "ಉಸಿರಾಟ ಮತ್ತು ನಾಡಿ ಪರಿಶೀಲಿಸಿ.",
      "ವ್ಯಕ್ತಿಯನ್ನು ಬಿಸಿ ಇಡಿ."
    ],
    warning: "ಮೂಳೆಹುರಿ ಹಾದಿಯನ್ನು ತಿರುಗಿಸುವುದು ಶಾಶ್ವತ ಪಾರ್ಶ್ವವಾಯುವಿಗೆ ಕಾರಣವಾಗಬಹುದು.",
    note: "ತಲೆ ಅಥವಾ ಬೆನ್ನಿನ ಹೊಡೆತದ ಬಳಿಕ ಎಚ್ಚರಿಕೆ ಅಗತ್ಯ."
  },
  {
    id: 27,
    title: "ಹಲ್ಲು ಗಾಯ",
    icon: "🦷",
    category: "injury",
    description: "ಹಲ್ಲು ಮುರಿಯುವುದು ಅಥವಾ ಬಿದ್ದುಹೋಗುವುದು",
    steps: [
      "ಹಲ್ಲು ಬಿದ್ದರೆ ಮೇಲೆ ಹಿಡಿಯಿರಿ, ಬೇರು ಭಾಗ ಮುಟ್ಟಬೇಡಿ.",
      "ಶುದ್ಧ ನೀರಿನಿಂದ ಸೌಮ್ಯವಾಗಿ ತೊಳೆಯಿರಿ.",
      "ಹಾಲು ಅಥವಾ ಉಪ್ಪುನೀರಿಗೆ ಇಡಿ.",
      "ತಕ್ಷಣ ದಂತ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
      "ರಕ್ತ ಬಂದರೆ ಒತ್ತಡ ನೀಡಿ.",
      "ಬೇರು ಭಾಗ ಒರೆಸಬೇಡಿ."
    ],
    warning: "ಹಾಲುಹಲ್ಲು ಬಿದ್ದರೆ ಹಿಂತಿರುಗಿಸಲು ಯತ್ನಿಸಬೇಡಿ.",
    note: "30 ನಿಮಿಷದೊಳಗೆ ವೈದ್ಯರನ್ನು ಭೇಟಿ ಮಾಡಿದರೆ ಹಲ್ಲು ಉಳಿಯಬಹುದು."
  },
  {
    id: 28,
    title: "ಕಿವಿಯಿಂದ ರಕ್ತ ಬರುವುದು",
    icon: "👂",
    category: "injury",
    description: "ತಲೆ ಗಾಯ ಅಥವಾ ಸೋಂಕಿನಿಂದ ಕಿವಿಯಿಂದ ರಕ್ತ ಅಥವಾ ದ್ರವ ಹರಿಯುವುದು",
    steps: [
      "ಕಿವಿಯಲ್ಲಿ ಏನನ್ನೂ ಹಾಕಬೇಡಿ.",
      "ತಲೆಯನ್ನು ಒಂದು ಕಡೆ ತಗ್ಗಿಸಿ ದ್ರವ ಹೊರಬಿಡಿ.",
      "ಹೊರಗಿನ ಗಾಯ ಇದ್ದರೆ ಸುತ್ತಮುತ್ತ ಶುದ್ಧಗೊಳಿಸಿ.",
      "ತಲೆ ಗಾಯದ ನಂತರ ರಕ್ತ ಬಂದರೆ ತಕ್ಷಣ ತುರ್ತು ನೆರವು ಪಡೆಯಿರಿ.",
      "ಕಿವಿಯನ್ನು ಒಣಗಿಸಿ ಇಡಿ."
    ],
    warning: "ತಲೆ ಗಾಯದ ನಂತರ ಕಿವಿಯಿಂದ ರಕ್ತ ಬರುವುದು ಅಪಾಯ ಸೂಚನೆ.",
    note: "ಯಾವುದೇ ದ್ರವ ಅಥವಾ ರಕ್ತ ಕಂಡರೆ ತಕ್ಷಣ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ."
  },
  {
    id: 29,
    title: "ಸೂರ್ಯ ದಹನ (ಸನ್‌ಬರ್ನ್)",
    icon: "☀️",
    category: "environmental",
    description: "ಸೂರ್ಯನ ಕಿರಣಗಳಿಂದ ಚರ್ಮ ಸುಡುವುದು",
    steps: [
      "ವ್ಯಕ್ತಿಯನ್ನು ನೆರಳಿಗೆ ಕರೆದೊಯ್ಯಿರಿ.",
      "ತಣ್ಣೀರಿನಿಂದ ಚರ್ಮ ತೊಳೆಯಿರಿ.",
      "ಅಲೋವೆರಾ ಜೆಲ್ ಅಥವಾ ಕ್ರಿಮ್ ಹಚ್ಚಿ.",
      "ಹೆಚ್ಚು ನೀರು ಕುಡಿಸಿ.",
      "ಚರ್ಮದ ಮೇಲೆ ಬಟ್ಟೆ ಸಡಿಲವಾಗಿ ಇಡಿ.",
      "ಬುಬುಳಗಳನ್ನು ಒಡೆಸಬೇಡಿ.",
      "ತೀವ್ರ ಸುಡಿಗೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ."
    ],
    warning: "ಗಂಭೀರ ಸನ್‌ಬರ್ನ್‌ನಿಂದ ದೇಹದ ನೀರು ಕಡಿಮೆಯಾಗಬಹುದು.",
    note: "ಸೂರ್ಯನ ಬೆಳಕಿನಲ್ಲಿ ಸನ್‌ಸ್ಕ್ರೀನ್ ಬಳಸಿ."
  },
  {
    id: 30,
    title: "ಕಡಿಮೆ ಸಕ್ಕರೆ (ಹೈಪೋಗ್ಲೈಸೀಮಿಯಾ)",
    icon: "🍭",
    category: "medical",
    description: "ರಕ್ತದಲ್ಲಿ ಸಕ್ಕರೆ ಮಟ್ಟ ಕಡಿಮೆಯಾಗುವುದು, ವಿಶೇಷವಾಗಿ ಮಧುಮೇಹಿಗಳಿಗೆ",
    steps: [
      "ಸಿಹಿ ಪಾನೀಯ ಅಥವಾ ಗ್ಲೂಕೋಸ್ ನೀಡಿ.",
      "10 ನಿಮಿಷದ ನಂತರ ಲಕ್ಷಣ ಪರಿಶೀಲಿಸಿ.",
      "ಅಗತ್ಯವಿದ್ದರೆ ಮತ್ತಷ್ಟು ಸಿಹಿ ನೀಡಿ.",
      "ಬೇಹೋಷ ಇದ್ದರೆ ಏನನ್ನೂ ಬಾಯಿಯಿಂದ ಕೊಡಬೇಡಿ.",
      "ತುರ್ತು ಸೇವೆಗೆ ಕರೆ ಮಾಡಿ."
    ],
    warning: "ಬೇಹೋಷ ವ್ಯಕ್ತಿಗೆ ತಿನ್ನಲು ಕೊಡಬೇಡಿ.",
    note: "ಶೀಘ್ರ ಕ್ರಮದಿಂದ ಅಪಾಯ ತಪ್ಪಿಸಬಹುದು."
  },
  {
    id: 31,
    title: "ಹೆಚ್ಚಿನ ಸಕ್ಕರೆ (ಹೈಪರ್ಗ್ಲೈಸೀಮಿಯಾ)",
    icon: "🩸",
    category: "medical",
    description: "ಇನ್ಸುಲಿನ್ ಕೊರತೆಯಿಂದ ರಕ್ತದಲ್ಲಿ ಸಕ್ಕರೆ ಪ್ರಮಾಣ ಹೆಚ್ಚಾಗುವುದು",
    steps: [
      "ಸಾಧ್ಯವಾದರೆ ರಕ್ತ ಸಕ್ಕರೆ ಪರೀಕ್ಷಿಸಿ.",
      "ವ್ಯಕ್ತಿ ಚೇತನದಲ್ಲಿದ್ದರೆ ನೀರು ಕುಡಿಸಲು ಸಹಾಯ ಮಾಡಿ.",
      "ಸಿಹಿ ಆಹಾರ ಕೊಡಬೇಡಿ.",
      "ಉಸಿರಾಟ ಮತ್ತು ಚೇತನ ಗಮನಿಸಿ.",
      "ಉಲ್ಟಿ ಅಥವಾ ಗೊಂದಲ ಇದ್ದರೆ ವೈದ್ಯರನ್ನು ಕರೆ ಮಾಡಿ.",
      "ಮಧುಮೇಹಿಯರಲ್ಲಿ ಕೀಟೋ ಆಸಿಡೋಸಿಸ್ ಲಕ್ಷಣ ಗಮನಿಸಿ."
    ],
    warning: "ಉಪಚಾರ ಇಲ್ಲದಿದ್ದರೆ ಕೋಮಾ ಸಂಭವಿಸಬಹುದು.",
    note: "ತಕ್ಷಣ ವೈದ್ಯಕೀಯ ನೆರವು ಪಡೆಯಿರಿ."
  },
  {
    id: 32,
    title: "ಆಹಾರ ವಿಷಬಾಧೆ",
    icon: "🍲",
    category: "poisoning",
    description: "ಮಾಲಿನ್ಯಗೊಂಡ ಆಹಾರ ಅಥವಾ ನೀರಿನಿಂದ ಉಂಟಾಗುವ ಅಸ್ವಸ್ಥತೆ",
    steps: [
      "ನೀರಿನ ಮೂಲಕ ಹೈಡ್ರೇಶನ್ ಕಾಯ್ದುಕೊಳ್ಳಿ.",
      "ಓಆರ್ಎಸ್ ಅಥವಾ ತೆಳುವಾದ ಪಾನೀಯ ನೀಡಿ.",
      "ಅಸಹನೆ ಇರುವವರೆಗೆ ಭಾರಿ ಆಹಾರ ತಪ್ಪಿಸಿ.",
      "ತೀವ್ರ ವಾಂತಿ, ಜ್ವರ ಅಥವಾ ರಕ್ತದ ಮಲ ಇದ್ದರೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
      "ಸ್ವಚ್ಛತೆಯನ್ನು ಪಾಲಿಸಿ."
    ],
    warning: "ಬಾಲಕರಲ್ಲಿ ಮತ್ತು ವೃದ್ಧರಲ್ಲಿ ನೀರಿನ ಕೊರತೆ ಅಪಾಯಕಾರಿಯಾಗಿದೆ.",
    note: "ತೈಲಯುಕ್ತ ಮತ್ತು ಹಾಲಿನ ಪದಾರ್ಥ ತಪ್ಪಿಸಿ."
  },
  {
    id: 33,
    title: "ಆತಂಕ ದಾಳಿ (ಪ್ಯಾನಿಕ್ ಅಟ್ಯಾಕ್)",
    icon: "😰",
    category: "medical",
    description: "ಆಕಸ್ಮಿಕವಾಗಿ ಉಂಟಾಗುವ ಭಯ ಅಥವಾ ಆತಂಕದ ಸ್ಥಿತಿ",
    steps: [
      "ವ್ಯಕ್ತಿಯನ್ನು ಶಾಂತಗೊಳಿಸಿ.",
      "ದೀರ್ಘ ಉಸಿರಾಟಕ್ಕೆ ಸಹಾಯ ಮಾಡಿ.",
      "ಶಾಂತ ಸ್ಥಳದಲ್ಲಿ ಕುಳ್ಳಿರಿಸಿ.",
      "ಬಟ್ಟೆ ಸಡಿಲಿಸಿ.",
      "ನಿಯಂತ್ರಿತ ಉಸಿರಾಟದ ಮೇಲೆ ಗಮನ ಕೇಂದ್ರೀಕರಿಸಲು ಹೇಳಿ.",
      "ದೀರ್ಘಕಾಲ ಲಕ್ಷಣ ಇದ್ದರೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ."
    ],
    warning: "ವ್ಯಕ್ತಿಯನ್ನು ಒಂಟಿಯಾಗಿ ಬಿಡಬೇಡಿ.",
    note: "ಭರವಸೆ ಮತ್ತು ಶಾಂತ ವಾತಾವರಣ ಉತ್ತಮ ಚಿಕಿತ್ಸೆ."
  },
  {
    id: 34,
    title: "ಬೇಹೋಶ (ಸಿಂಕೋಪ್)",
    icon: "🪫",
    category: "medical",
    description: "ಮಸ್ತಿಷ್ಕಕ್ಕೆ ರಕ್ತ ಪ್ರವಾಹ ಕಡಿಮೆಯಾದಾಗ ಚೇತನ ಕಳೆದುಕೊಳ್ಳುವುದು",
    steps: [
      "ವ್ಯಕ್ತಿಯನ್ನು ಹಾಸಿಸಿ ಕಾಲುಗಳನ್ನು ಮೇಲಕ್ಕೆ ಎತ್ತಿ.",
      "ಕಟ್ಟಿದ ಬಟ್ಟೆ ಸಡಿಲಿಸಿ.",
      "ಉಸಿರಾಟ ಮತ್ತು ನಾಡಿ ಪರೀಕ್ಷಿಸಿ.",
      "ಉಸಿರಾಟ ಇಲ್ಲದಿದ್ದರೆ ಸಿಪಿಆರ್ ಪ್ರಾರಂಭಿಸಿ.",
      "ಚೇತನ ಬಂದ ನಂತರ ನೀರು ನೀಡಿ.",
      "ಪುನಃಪುನಃ ಬೇಹೋಶವಾದರೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ."
    ],
    warning: "ಬೇಹೋಶದ ಜೊತೆ ಎದೆನೋವು ಇದ್ದರೆ ಇದು ತುರ್ತು ಪರಿಸ್ಥಿತಿ.",
    note: "ವ್ಯಕ್ತಿಯ ಮೇಲೆ ನೀರು ಎರಚುವುದು ಬೇಡ."
  },
  {
    id: 35,
    title: "ರಾಸಾಯನಿಕ ಸುಡು ಗಾಯ",
    icon: "🧪",
    category: "burns",
    description: "ಕಡಿದ ರಾಸಾಯನಿಕಗಳಿಂದ ಚರ್ಮ ಅಥವಾ ಕಣ್ಣಿಗೆ ಹಾನಿಯಾಗುವುದು",
    steps: [
      "ಸ್ವಯಂ ರಕ್ಷಣೆಗಾಗಿ ಕೈಗವಸು ಧರಿಸಿ.",
      "ಮಾಲಿನ್ಯಗೊಂಡ ಬಟ್ಟೆ ತೆಗೆದುಹಾಕಿ.",
      "ಗಾಯವನ್ನು 20 ನಿಮಿಷ ತಣ್ಣೀರಿನಿಂದ ತೊಳೆಯಿರಿ.",
      "ಕ್ರೀಮ್ ಅಥವಾ ಎಣ್ಣೆ ಬಳಸದಿರಿ.",
      "ಶುದ್ಧ ಬಟ್ಟೆಯಿಂದ ಮುಚ್ಚಿ.",
      "ತಕ್ಷಣ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ."
    ],
    warning: "ರಾಸಾಯನಿಕವನ್ನು ಮತ್ತೊಂದು ದ್ರವದಿಂದ ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಬೇಡಿ.",
    note: "ಉದ್ದಕಾಲ ತಣ್ಣೀರು ತೊಳೆಯುವುದು ಅತ್ಯಂತ ಪರಿಣಾಮಕಾರಿ."
  },
  {
    id: 36,
    title: "ನಖ ಗಾಯ",
    icon: "💅",
    category: "injury",
    description: "ನಖ ಮುರಿಯುವುದು, ಕತ್ತರಿಸಿಕೊಳ್ಳುವುದು ಅಥವಾ ಉದುರುವುದು",
    steps: [
      "ಸೋಪು ಮತ್ತು ನೀರಿನಿಂದ ತೊಳೆಯಿರಿ.",
      "ತಣ್ಣೀರಿನ ಪ್ಯಾಕ್ ಇಡಿ.",
      "ನಾನ್‌ಸ್ಟಿಕ್ ಪಟ್ಟಿ ಹಾಕಿ.",
      "ನಖ ಭಾಗವನ್ನು ಎಳೆಬೇಡಿ.",
      "ಗಂಭೀರ ರಕ್ತಸ್ರಾವ ಇದ್ದರೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ."
    ],
    warning: "ನಖವನ್ನು ಬಲದಿಂದ ಎಳೆಬೇಡಿ.",
    note: "ಪುಪ್ಪು ಅಥವಾ ಕೆಂಪಾಗಿದ್ದರೆ ಸೋಂಕಿನ ಸೂಚನೆ."
  },
  {
    id: 37,
    title: "ಕುಚ್ಚು ಗಾಯ (ಕ್ರಶ್ ಇಂಜುರಿ)",
    icon: "💪",
    category: "injury",
    description: "ಭಾರವಾದ ವಸ್ತು ಅಂಗದ ಮೇಲೆ ಬಿದ್ದಾಗ ಅಥವಾ ಒತ್ತಿದಾಗ ಉಂಟಾಗುವ ಗಾಯ",
    steps: [
      "ತುರ್ತು ಸೇವೆಗೆ ಕರೆ ಮಾಡಿ.",
      "ವಸ್ತುವನ್ನು ತಕ್ಷಣ ತೆಗೆದುಬಿಡಬೇಡಿ.",
      "ರಕ್ತಸ್ರಾವ ನಿಯಂತ್ರಿಸಿ.",
      "ಉಸಿರಾಟ ಮತ್ತು ನಾಡಿ ಪರಿಶೀಲಿಸಿ.",
      "ವ್ಯಕ್ತಿಯನ್ನು ಬಿಸಿ ಮತ್ತು ಶಾಂತವಾಗಿ ಇರಿಸಿ."
    ],
    warning: "ದೀರ್ಘ ಕಾಲ ಒತ್ತಿದರೆ ಹೃದಯ ಅಥವಾ ಕಿಡ್ನಿಗೆ ಹಾನಿಯಾಗಬಹುದು.",
    note: "ವೈದ್ಯಕೀಯ ನೆರವು ಅತ್ಯಗತ್ಯ."
  },
  {
    id: 38,
    title: "ಮೂಗಿನಲ್ಲಿ ವಸ್ತು ಸಿಲುಕುವುದು",
    icon: "👃",
    category: "injury",
    description: "ಮೂಗಿನಲ್ಲಿ ಚಿಕ್ಕ ವಸ್ತು ಸಿಲುಕುವುದು (ಮಕ್ಕಳಲ್ಲಿ ಸಾಮಾನ್ಯ)",
    steps: [
      "ವಸ್ತುವನ್ನು ಒಳಗೆ ತಳ್ಳಬೇಡಿ.",
      "ಮಕ್ಕಳಿಗೆ ನಿಧಾನವಾಗಿ ಉಸಿರೆಳೆಯಲು ಹೇಳಿ.",
      "ಒಂದು ನಾಸಿಕೆಯನ್ನು ಮುಚ್ಚಿ, ಇನ್ನೊಂದರಿಂದ ನಿಧಾನವಾಗಿ ಫುಕ್ಕಿಸಿ.",
      "ಉಪಕರಣದಿಂದ ತೆಗೆಯಲು ಪ್ರಯತ್ನಿಸಬೇಡಿ.",
      "ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ."
    ],
    warning: "ಕಾಟನ್ ಸ್ವಾಬ್ ಅಥವಾ ಪಿನ್ ಬಳಸಬೇಡಿ.",
    note: "ಮಗು ಶಾಂತವಾಗಿರಲು ಪ್ರಯತ್ನಿಸಿ."
  },
  {
    id: 39,
    title: "ಕಿವಿಯಲ್ಲಿ ವಸ್ತು ಅಥವಾ ಕೀಟ ಸಿಲುಕುವುದು",
    icon: "👂",
    category: "injury",
    description: "ಕಿವಿಯಲ್ಲಿ ಕೀಟ ಅಥವಾ ವಸ್ತು ಸಿಲುಕುವ ಸ್ಥಿತಿ",
    steps: [
      "ಕಿವಿಯಲ್ಲಿ ಏನನ್ನೂ ಹಾಕಬೇಡಿ.",
      "ತಲೆಯನ್ನು ಬದಿಗೆ ತಗ್ಗಿಸಿ ವಸ್ತು ಹೊರಬಿಡಿ.",
      "ಕೀಟ ಇದ್ದರೆ ಸ್ವಲ್ಪ ಎಣ್ಣೆ ಹಾಕಿ ಹೊರಬರಲು ಬಿಡಿ.",
      "ವಸ್ತು ಹೊರಬಾರದಿದ್ದರೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ."
    ],
    warning: "ಟ್ವೀಜರ್ ಅಥವಾ ಸ್ಟಿಕ್ ಬಳಸಬೇಡಿ.",
    note: "ತಪ್ಪು ಪ್ರಯತ್ನದಿಂದ ಕಿವಿಪರದೆ ಹಾನಿಯಾಗಬಹುದು."
  },
  {
    id: 40,
    title: "ಹನುವಿನ ಗಾಯ",
    icon: "🦷",
    category: "injury",
    description: "ಹನು ಮುರಿಯುವುದು ಅಥವಾ ಜಾರಿ ಹೋಗುವುದು",
    steps: [
      "ಮೂಗನ್ನು ಮುಚ್ಚಿ ಅಥವಾ ಹನು ಸ್ಥಿರಗೊಳಿಸಿ.",
      "ತಣ್ಣೀರಿನ ಪ್ಯಾಕ್ ಇಡಿ.",
      "ಪಟ್ಟಿ ಅಥವಾ ಬಟ್ಟೆಯಿಂದ ಸಹಾಯ ನೀಡಿ.",
      "ಹನು ಚಲಿಸಬೇಡಿ.",
      "ತಕ್ಷಣ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ."
    ],
    warning: "ಹನು ನೇರ ಮಾಡಲು ಪ್ರಯತ್ನಿಸಬೇಡಿ.",
    note: "ಉಸಿರಾಟ ಕಷ್ಟವಾಗಿದರೆ ತುರ್ತು ನೆರವು ಪಡೆಯಿರಿ."
  },
  {
    id: 41,
    title: "ಹೊಟ್ಟೆ ಗಾಯ",
    icon: "🫃",
    category: "injury",
    description: "ಹೊಟ್ಟೆಗೆ ಹೊಡೆತ ಅಥವಾ ಅಪಘಾತದಿಂದ ಒಳಗಿನ ಅಥವಾ ಹೊರಗಿನ ಗಾಯ",
    steps: [
      "ತಕ್ಷಣ ತುರ್ತು ಸೇವೆಗೆ ಕರೆ ಮಾಡಿ.",
      "ಅಂಗ ಹೊರಗೆ ಬಂದಿದ್ದರೆ ಹಿಂತಿರುಗಿಸಲು ಯತ್ನಿಸಬೇಡಿ — ಶುದ್ಧ ತೇವ ಬಟ್ಟೆಯಿಂದ ಮುಚ್ಚಿ.",
      "ವ್ಯಕ್ತಿಯನ್ನು ಬೆನ್ನಿನ ಮೇಲೆ ಹಾಸಿಸಿ ಮತ್ತು ಮೊಣಕಾಲು ಸ್ವಲ್ಪ ಬಾಗಿರಿ.",
      "ಆಹಾರ ಅಥವಾ ನೀರು ಕೊಡಬೇಡಿ.",
      "ಉಸಿರಾಟ ಮತ್ತು ಶಾಕ್ ಲಕ್ಷಣ ಪರಿಶೀಲಿಸಿ.",
      "ವ್ಯಕ್ತಿಯನ್ನು ಶಾಂತವಾಗಿ ಇರಿಸಿ."
    ],
    warning: "ಹೊರಗಿನ ಗಾಯ ಇಲ್ಲದಿದ್ದರೂ ಒಳಗಿನ ರಕ್ತಸ್ರಾವ ಇರಬಹುದು.",
    note: "ತಕ್ಷಣ ವೈದ್ಯಕೀಯ ನೆರವು ಅಗತ್ಯ."
  },
  {
    id: 42,
    title: "ಓಕರಿ (ವಾಂತಿ)",
    icon: "🤢",
    category: "medical",
    description: "ಜೀರ್ಣ ಸಮಸ್ಯೆ ಅಥವಾ ವಿಷದ ಪರಿಣಾಮದಿಂದ ಹೊಟ್ಟೆಯೊಳಗಿನ ವಸ್ತು ಹೊರಬರುವುದು",
    steps: [
      "ವ್ಯಕ್ತಿಯನ್ನು ಬದಿಯಲ್ಲಿ ಮಲಗಿಸಿ ಉಸಿರಾಟಕ್ಕೆ ಸಹಾಯ ಮಾಡಿ.",
      "ವಾಂತಿ ನಿಂತ ನಂತರ ಸ್ವಲ್ಪಸ್ವಲ್ಪವಾಗಿ ನೀರು ನೀಡಿ.",
      "ದ್ರವ ಅಥವಾ ಓಆರ್ಎಸ್ ನೀಡಿ.",
      "ಭಾರಿ ಅಥವಾ ಎಣ್ಣೆಯ ಆಹಾರ ತಪ್ಪಿಸಿ.",
      "ತೀವ್ರ ವಾಂತಿ ಅಥವಾ ರಕ್ತ ಇದ್ದರೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ."
    ],
    warning: "ವಾಂತಿಯ ನಂತರ ತಕ್ಷಣ ಆಹಾರ ಕೊಡಬೇಡಿ.",
    note: "ಪುನಃಪುನಃ ವಾಂತಿ ಗಂಭೀರ ಲಕ್ಷಣವಾಗಬಹುದು."
  },
  {
    id: 43,
    title: "ಜಲದೋಷ (ಡೈರಿಯಾ)",
    icon: "🚽",
    category: "medical",
    description: "ಮಲದ ಪ್ರಮಾಣ ಹೆಚ್ಚಾಗಿ ನೀರಿನ ಕೊರತೆ ಉಂಟಾಗುವುದು",
    steps: [
      "ಓಆರ್ಎಸ್ ಅಥವಾ ದ್ರವ ನೀಡಿ.",
      "ದ್ರವ ಆಹಾರವನ್ನು ಹೆಚ್ಚಿಸಿ.",
      "ಹೈಜೀನ್ ಕಾಪಾಡಿ.",
      "ಹಾಲು ಮತ್ತು ತೈಲಯುಕ್ತ ಆಹಾರ ತಪ್ಪಿಸಿ.",
      "ರಕ್ತಮಲ ಅಥವಾ ಜ್ವರ ಇದ್ದರೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ."
    ],
    warning: "ಮಕ್ಕಳಲ್ಲಿ ಮತ್ತು ವೃದ್ಧರಲ್ಲಿ ನೀರಿನ ಕೊರತೆ ಅಪಾಯಕಾರಿಯಾಗಿದೆ.",
    note: "ದೀರ್ಘಕಾಲದ ಜಲದೋಷ ವೈದ್ಯಕೀಯ ಚಿಕಿತ್ಸೆ ಅಗತ್ಯ."
  },
  {
    id: 44,
    title: "ಎದೆನೋವು (ಹೃದಯ ಸಂಬಂಧವಿಲ್ಲದ)",
    icon: "😖",
    category: "medical",
    description: "ಸ್ನಾಯು ಎಳೆತ, ಆತಂಕ ಅಥವಾ ಉಸಿರಾಟದ ಸೋಂಕಿನಿಂದ ಉಂಟಾಗುವ ಎದೆನೋವು",
    steps: [
      "ವ್ಯಕ್ತಿಯನ್ನು ಆರಾಮದಾಯಕವಾಗಿ ಕುಳ್ಳಿರಿಸಿ.",
      "ಆಳವಾಗಿ ಉಸಿರಾಡಲು ಹೇಳಿ.",
      "ಬಟ್ಟೆ ಸಡಿಲಿಸಿ.",
      "ನೋವು ಮುಂದುವರಿದರೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
      "ಹೃದಯ ಸಮಸ್ಯೆಯ ಸಂಶಯವಿದ್ದರೆ ತುರ್ತು ನೆರವು ಪಡೆಯಿರಿ."
    ],
    warning: "ಹೃದಯನೋವಿನಿಂದ ವಿಭಿನ್ನಗೊಳಿಸಬೇಕು.",
    note: "ನೋವನ್ನು ನಿರ್ಲಕ್ಷಿಸಬೇಡಿ."
  },
  {
    id: 45,
    title: "ಬೆನ್ನುನೋವು ಅಥವಾ ಸ್ನಾಯು ಎಳೆತ",
    icon: "💆",
    category: "injury",
    description: "ಮೂಳೆ ಅಥವಾ ಸ್ನಾಯು ಹೆಚ್ಚು ಎಳೆಯಲ್ಪಟ್ಟ ಸ್ಥಿತಿ ಅಥವಾ ದಣಿವು",
    steps: [
      "ವ್ಯಕ್ತಿಯನ್ನು ಹಾಸಿಸಿ ವಿಶ್ರಾಂತಿ ನೀಡಿರಿ.",
      "ತಣ್ಣೀರಿನ ಪ್ಯಾಕ್ 15 ನಿಮಿಷ ಇಡಿ.",
      "ಭಾರಿ ವಸ್ತು ಎತ್ತಬೇಡಿ.",
      "ದೀರ್ಘಕಾಲದ ನೋವಿದ್ದರೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ."
    ],
    warning: "ತೀವ್ರ ನೋವಿನ ಪ್ರದೇಶದಲ್ಲಿ ಮಸಾಜ್ ಮಾಡಬೇಡಿ.",
    note: "ಹಳೆಯ ಬೆನ್ನುನೋವಿಗೆ ಫಿಸಿಯೊಥೆರಪಿ ಉಪಯುಕ್ತ."
  },
  {
    id: 46,
    title: "ಕೈ ಅಥವಾ ಬೆರಳು ಕತ್ತರಿಕೆ",
    icon: "✋",
    category: "injury",
    description: "ಕೈ ಅಥವಾ ಬೆರಳಿಗೆ ಸಣ್ಣ ಕತ್ತರಿಕೆ ಅಥವಾ ಗಾಯ",
    steps: [
      "ಶುದ್ಧ ನೀರಿನಿಂದ ತೊಳೆಯಿರಿ.",
      "ಆಂಟಿಸೆಪ್ಟಿಕ್ ಹಚ್ಚಿ.",
      "ಪಟ್ಟಿ ಹಾಕಿ ಮತ್ತು ಕೈ ಎತ್ತಿ ಇಡಿ.",
      "ತಣ್ಣೀರು ಪ್ಯಾಕ್ ಇಡಿ.",
      "ಗಂಭೀರ ಗಾಯಕ್ಕೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ."
    ],
    warning: "ಗಾಯದೊಳಗಿನ ವಸ್ತು ತೆಗೆದುಹಾಕಬೇಡಿ.",
    note: "ಪಟ್ಟಿಯನ್ನು ಸ್ವಚ್ಛವಾಗಿ ಇರಿಸಿ."
  },
  {
    id: 47,
    title: "ಕಣ್ಣಿನಲ್ಲಿ ಸುಡುವಿಕೆ (ಅಲರ್ಜಿ ಅಥವಾ ಧೂಳು)",
    icon: "👀",
    category: "injury",
    description: "ಧೂಳು, ಹೊಗೆ ಅಥವಾ ಅಲರ್ಜಿ‌ನಿಂದ ಕಣ್ಣು ಕೆಂಪಾಗುವುದು",
    steps: [
      "ಶುದ್ಧ ನೀರಿನಿಂದ ಕಣ್ಣು ತೊಳೆಯಿರಿ.",
      "ಕಣ್ಣನ್ನು ರಗಡಬೇಡಿ.",
      "ಕೃತಕ ಕಣ್ಣೀರು ಹಾಕಿ.",
      "ಸೋಂಕು ಅಥವಾ ನೋವು ಇದ್ದರೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ."
    ],
    warning: "ದೀರ್ಘಕಾಲದ ಕೆಂಪು ಕಣ್ಣು ಸೋಂಕಿನ ಲಕ್ಷಣವಾಗಬಹುದು.",
    note: "ಇತರರ ಐ ಡ್ರಾಪ್ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ."
  },
  {
    id: 48,
    title: "ಆಳವಾದ ಚುಚ್ಚು ಗಾಯ",
    icon: "🧷",
    category: "injury",
    description: "ಸೂಜಿ ಅಥವಾ ಕೀಲು ಮುಂತಾದವುಗಳಿಂದ ಉಂಟಾಗುವ ಆಳವಾದ ಗಾಯ",
    steps: [
      "ಶುದ್ಧ ನೀರಿನಿಂದ ನಿಧಾನವಾಗಿ ತೊಳೆಯಿರಿ.",
      "ಸಿಲುಕಿದ ವಸ್ತು ತೆಗೆದುಬಿಡಬೇಡಿ.",
      "ಪಟ್ಟಿ ಹಾಕಿ.",
      "ಟೀಟನಸ್ ಲಸಿಕೆ ಪಡೆಯಿರಿ.",
      "ಸೋಂಕು ಲಕ್ಷಣ ಗಮನಿಸಿ."
    ],
    warning: "ಆಳವಾದ ಗಾಯದಲ್ಲಿ ಸೋಂಕಿನ ಅಪಾಯ ಹೆಚ್ಚು.",
    note: "ಗಾಯದೊಳಗೆ ಕ್ರೀಮ್ ಹಚ್ಚಬೇಡಿ."
  },
  {
    id: 49,
    title: "ಬುಬುಳುಗಳು (ಬ್ಲಿಸ್ಟರ್‌ಗಳು)",
    icon: "🫧",
    category: "injury",
    description: "ರಬ್ಬಿಂಗ್ ಅಥವಾ ಸುಡುವಿಕೆಯಿಂದ ಚರ್ಮದೊಳಗೆ ನೀರು ತುಂಬಿದ ಬುಬುಳು",
    steps: [
      "ಬುಬುಳವನ್ನು ಒಡೆಸಬೇಡಿ.",
      "ಸೋಪು ಮತ್ತು ನೀರಿನಿಂದ ಸ್ವಚ್ಛಗೊಳಿಸಿ.",
      "ಸಡಿಲ ಪಟ್ಟಿ ಹಾಕಿ.",
      "ತಣ್ಣೀರಿನ ಬಟ್ಟೆ ಇಡಿ.",
      "ದೊಡ್ಡ ಬುಬುಳಕ್ಕೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ."
    ],
    warning: "ಒಡೆಸಿದರೆ ಸೋಂಕಿನ ಅಪಾಯ ಹೆಚ್ಚಾಗುತ್ತದೆ.",
    note: "ಚರ್ಮವನ್ನು ಸ್ವಚ್ಛ ಮತ್ತು ಒಣಗಿಸಿಕೊಂಡು ಇರಿಸಿ."
  },
  {
    id: 50,
    title: "ಕಾಲಿಗೆ ಕೀಲು ಅಥವಾ ನುಣುಪು ಚುಚ್ಚುವುದು",
    icon: "🦶",
    category: "injury",
    description: "ಕಾಲಿಗೆ ಕೀಲು ಅಥವಾ ಮುಳ್ಳು ಚುಚ್ಚಿದ ಗಾಯ",
    steps: [
      "ಸೋಪು ಮತ್ತು ನೀರಿನಿಂದ ತೊಳೆಯಿರಿ.",
      "ರಕ್ತಸ್ರಾವ ನಿಲ್ಲಿಸಲು ಒತ್ತಡ ನೀಡಿ.",
      "ಆಂಟಿಸೆಪ್ಟಿಕ್ ಹಚ್ಚಿ.",
      "ಟೀಟನಸ್ ಲಸಿಕೆ ಪಡೆಯಿರಿ.",
      "ಗಾಯವನ್ನು ಎತ್ತಿ ಮತ್ತು ಒಣಗಿಸಿ ಇಡಿ."
    ],
    warning: "ಟೀಟನಸ್ ಅಪಾಯ ಹೆಚ್ಚು.",
    note: "ಗಾಯ ಮುಚ್ಚುವ ಮೊದಲು ಒಣಗಿಸಿ ಇಡಿ."
  },
  {
    id: 51,
    title: "ಮೂಗಿನ ಗಾಯ",
    icon: "👃",
    category: "injury",
    description: "ಮೂಗು ಬಿದ್ದು ಗಾಯವಾಗುವುದು ಅಥವಾ ರಕ್ತಸ್ರಾವವಾಗುವುದು",
    steps: [
      "ವ್ಯಕ್ತಿಯನ್ನು ನೇರವಾಗಿ ಕುಳ್ಳಿರಿಸಿ ಮತ್ತು ತಲೆಯನ್ನು ಮುಂದೆ ತಗ್ಗಿಸಿ.",
      "ಮೂಗಿನ ಮೃದು ಭಾಗವನ್ನು 10 ನಿಮಿಷ ಒತ್ತಿರಿ.",
      "ತಣ್ಣೀರಿನ ಬಟ್ಟೆ ಅಥವಾ ಐಸ್ ಇಡಿ.",
      "ಮೂಗು ಫುಕ್ಕಿಸಬೇಡಿ ಅಥವಾ ಒತ್ತಬೇಡಿ.",
      "20 ನಿಮಿಷಕ್ಕೂ ಹೆಚ್ಚು ರಕ್ತ ಬಂದರೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ."
    ],
    warning: "ತಲೆಯನ್ನು ಹಿಂದಕ್ಕೆ ತಗ್ಗಿಸಬೇಡಿ.",
    note: "ಮೂಗು ಟೇಢಾಗಿದ್ದರೆ ಅಥವಾ ಹೆಚ್ಚು ಊತ ಇದ್ದರೆ ತಕ್ಷಣ ತುರ್ತು ನೆರವು ಪಡೆಯಿರಿ."
  },
  {
    id: 52,
    title: "ಎದೆಗೆ ಚುಚ್ಚು ಗಾಯ",
    icon: "🏥",
    category: "injury",
    description: "ಎದೆಗೆ ಚುಚ್ಚುವ ಗಾಯ ಅಥವಾ ಒಳಾಂಗದ ಹಾನಿ",
    steps: [
      "ತಕ್ಷಣ ತುರ್ತು ಸೇವೆಗೆ ಕರೆ ಮಾಡಿ.",
      "ವಸ್ತು ಒಳಗಿದ್ದರೆ ಅದನ್ನು ತೆಗೆದುಹಾಕಬೇಡಿ.",
      "ಗಾಯವನ್ನು ಶುದ್ಧ ಬಟ್ಟೆಯಿಂದ ಮುಚ್ಚಿ ಮತ್ತು ಮೂರು ಬದಿಗಳಲ್ಲಿ ಟೇಪ್ ಹಾಕಿ.",
      "ಉಸಿರಾಟ ಪರಿಶೀಲಿಸಿ.",
      "ವ್ಯಕ್ತಿಯನ್ನು ಶಾಂತವಾಗಿ ಇರಿಸಿ.",
      "ಸಾಕು ಉಸಿರಾಡಲು ಅರ್ಧ ಕುಳಿತ ಸ್ಥಿತಿಯಲ್ಲಿ ಇರಿಸಿ."
    ],
    warning: "ಗಾಯವನ್ನು ಸಂಪೂರ್ಣ ಮುಚ್ಚಬೇಡಿ, ಹವಾ ಹೊರಬರಬೇಕು.",
    note: "ಇದು ಜೀವಾಪಾಯಕರ ಪರಿಸ್ಥಿತಿ — ತಕ್ಷಣ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ."
  },
  {
    id: 53,
    title: "ನೀರಿನ ಕೊರತೆ (ಡಿಹೈಡ್ರೇಶನ್)",
    icon: "💧",
    category: "medical",
    description: "ದೇಹದಲ್ಲಿ ನೀರು ಮತ್ತು ಉಪ್ಪಿನ ಪ್ರಮಾಣ ಕಡಿಮೆಯಾಗುವುದು",
    steps: [
      "ವ್ಯಕ್ತಿಯನ್ನು ನೆರಳಿಗೆ ಕರೆದೊಯ್ಯಿರಿ.",
      "ತಣ್ಣೀರಿನ ನೀರು ಅಥವಾ ಓಆರ್ಎಸ್ ನೀಡಿ.",
      "ಕಾಫಿ ಅಥವಾ ಮದ್ಯ ಕೊಡಬೇಡಿ.",
      "ಬಟ್ಟೆ ಸಡಿಲಿಸಿ.",
      "ಬೇಹೋಶ ಅಥವಾ ವಾಂತಿ ಇದ್ದರೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ."
    ],
    warning: "ಗಂಭೀರ ನೀರಿನ ಕೊರತೆಯಿಂದ ಶಾಕ್ ಉಂಟಾಗಬಹುದು.",
    note: "ನೀರು ಸ್ವಲ್ಪಸ್ವಲ್ಪವಾಗಿ ಕೊಡುವುದು ಉತ್ತಮ."
  },
  {
    id: 54,
    title: "ಹೀಟ್ ಎಕ್ಸ್ಹಾಸ್ಷನ್ (ಬಿಸಿಯಿಂದ ದಣಿವು)",
    icon: "🌡️",
    category: "environmental",
    description: "ಬಿಸಿಯಿಂದ ದೇಹದ ತಾಪಮಾನ ಹೆಚ್ಚಾಗಿ ದಣಿವು ಮತ್ತು ದುರ್ಬಲತೆ",
    steps: [
      "ವ್ಯಕ್ತಿಯನ್ನು ನೆರಳಿಗೆ ಅಥವಾ ತಂಪಾದ ಸ್ಥಳಕ್ಕೆ ಕರೆದೊಯ್ಯಿರಿ.",
      "ಬಟ್ಟೆ ಸಡಿಲಿಸಿ ಮತ್ತು ತಣ್ಣೀರಿನ ಬಟ್ಟೆ ಇಡಿ.",
      "ನೀರು ಅಥವಾ ಓಆರ್ಎಸ್ ನೀಡಿ.",
      "ಪಾದಗಳನ್ನು ಸ್ವಲ್ಪ ಎತ್ತಿ ಹಾಸಿಸಿ.",
      "ಗಾಬರಿ ಅಥವಾ ವಾಂತಿ ಇದ್ದರೆ ತುರ್ತು ಸಹಾಯ ಪಡೆಯಿರಿ."
    ],
    warning: "ಇದರಿಂದ ಹೀಟ್ ಸ್ಟ್ರೋಕ್ ಉಂಟಾಗಬಹುದು.",
    note: "ತಂಪು ಮಾಡುವುದು ಮತ್ತು ವಿಶ್ರಾಂತಿ ನೀಡುವುದು ಮುಖ್ಯ."
  },
  {
    id: 55,
    title: "ಕಾರ್ಬನ್ ಮೋನಾಕ್ಸೈಡ್ ವಿಷಬಾಧೆ",
    icon: "☠️",
    category: "poisoning",
    description: "ಕಾರ್ಬನ್ ಮೋನಾಕ್ಸೈಡ್ ಅನಿಲ ಉಸಿರಾಟದಿಂದ ದೇಹಕ್ಕೆ ಆಮ್ಲಜನಕ ಕೊರತೆಯಾಗುವುದು",
    steps: [
      "ವ್ಯಕ್ತಿಯನ್ನು ತಾಜಾ ಗಾಳಿಯ ಸ್ಥಳಕ್ಕೆ ಕರೆದೊಯ್ಯಿರಿ.",
      "ಸ್ವತಃ ಅಪಾಯ ಪ್ರದೇಶಕ್ಕೆ ಹೋಗಬೇಡಿ.",
      "ಬಟ್ಟೆ ಸಡಿಲಿಸಿ.",
      "ಉಸಿರಾಟ ಪರಿಶೀಲಿಸಿ.",
      "ಉಸಿರಾಟ ಇಲ್ಲದಿದ್ದರೆ ಸಿಪಿಆರ್ ಪ್ರಾರಂಭಿಸಿ.",
      "ತುರ್ತು ಸೇವೆಗೆ ಕರೆ ಮಾಡಿ."
    ],
    warning: "ಕಾರ್ಬನ್ ಮೋನಾಕ್ಸೈಡ್ ನಿರ್ವರ್ಣ ಮತ್ತು ವಾಸನೆರಹಿತ — ಎಚ್ಚರಿಕೆ ಅಗತ್ಯ.",
    note: "ಮನೆಯಲ್ಲು CO ಡಿಟೆಕ್ಟರ್ ಇಡುವುದು ಸುರಕ್ಷಿತ."
  },
  {
    id: 56,
    title: "ವಿದ್ಯುತ್ ಸುಡು ಗಾಯ",
    icon: "⚡",
    category: "electricshock",
    description: "ವಿದ್ಯುತ್ ಸ್ಪರ್ಶದಿಂದ ಒಳಾಂಗ ಮತ್ತು ಚರ್ಮ ಸುಡುವುದು",
    steps: [
      "ಮೊದಲು ವಿದ್ಯುತ್ ಮೂಲವನ್ನು ಆರಿಸಿ.",
      "ಉಸಿರಾಟ ಮತ್ತು ನಾಡಿ ಪರಿಶೀಲಿಸಿ.",
      "ತುರ್ತು ಸೇವೆಗೆ ಕರೆ ಮಾಡಿ.",
      "ಪ್ರವೇಶ ಮತ್ತು ನಿರ್ಗಮನ ಗಾಯಗಳನ್ನು ಮುಚ್ಚಿ.",
      "ಬೃಹತ್ ಸುಡಿಗೆ ನೀರು ಹಾಕಬೇಡಿ.",
      "ಸಿಪಿಆರ್ ಮಾಡಲು ಸಿದ್ಧರಿರಿ."
    ],
    warning: "ವಿದ್ಯುತ್ ಶಾಕ್ ಒಳಾಂಗಗಳಿಗೆ ಗಂಭೀರ ಹಾನಿ ಉಂಟುಮಾಡಬಹುದು.",
    note: "ಹಾಸ್ಪಿಟಲ್ ಪರೀಕ್ಷೆ ಅಗತ್ಯ."
  },
  {
    id: 57,
    title: "ಧೂಮ ಅಥವಾ ಅನಿಲ ಉಸಿರಾಟ",
    icon: "💨",
    category: "breathing",
    description: "ಆಗ್ನಿ ಅಥವಾ ವಿಷಕಾರಿ ಅನಿಲ ಉಸಿರಾಟದಿಂದ ಉಸಿರಾಟದ ತೊಂದರೆ",
    steps: [
      "ವ್ಯಕ್ತಿಯನ್ನು ತಾಜಾ ಗಾಳಿಯ ಪ್ರದೇಶಕ್ಕೆ ಕರೆದೊಯ್ಯಿರಿ.",
      "ಉಸಿರಾಟ ಮತ್ತು ನಾಡಿ ಪರಿಶೀಲಿಸಿ.",
      "ಬಟ್ಟೆ ಸಡಿಲಿಸಿ.",
      "ಉಸಿರಾಟ ಇಲ್ಲದಿದ್ದರೆ ಸಿಪಿಆರ್ ಪ್ರಾರಂಭಿಸಿ.",
      "ತುರ್ತು ಸೇವೆಗೆ ಕರೆ ಮಾಡಿ.",
      "ವ್ಯಕ್ತಿಯನ್ನು ನೇರವಾಗಿ ಕುಳ್ಳಿರಿಸಿ."
    ],
    warning: "ಧೂಮದಿಂದ ಉಸಿರಿನ ದಾರಿ ಊತಗೊಳ್ಳಬಹುದು.",
    note: "ಲಕ್ಷಣ ಹಗುರವಾಗಿದ್ದರೂ ವೈದ್ಯರನ್ನು ಭೇಟಿ ಮಾಡಿ."
  },
  {
    id: 58,
    title: "ನಾಯಿಯ ಕಚ್ಚು",
    icon: "🐕",
    category: "bites",
    description: "ನಾಯಿ ಕಚ್ಚಿದ ನಂತರ ಉಂಟಾಗುವ ಗಾಯ ಅಥವಾ ಸೋಂಕು",
    steps: [
      "ಗಾಯವನ್ನು ಸೋಪು ಮತ್ತು ನೀರಿನಿಂದ ತೊಳೆಯಿರಿ.",
      "ಆಂಟಿಸೆಪ್ಟಿಕ್ ಹಚ್ಚಿ.",
      "ಪಟ್ಟಿ ಹಾಕಿ.",
      "ರೇಬೀಸ್ ಮತ್ತು ಟೀಟನಸ್ ಲಸಿಕೆಗಾಗಿ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
      "ಸೋಂಕಿನ ಲಕ್ಷಣ ಗಮನಿಸಿ."
    ],
    warning: "ನಾಯಿಯ ಕಚ್ಚಿನಿಂದ ರೇಬೀಸ್ ಅಪಾಯವಿದೆ.",
    note: "ಅಗತ್ಯವಿದ್ದರೆ ಸ್ಥಳೀಯ ಅಧಿಕಾರಿಗಳಿಗೆ ಮಾಹಿತಿ ನೀಡಿ."
  },
  {
    id: 59,
    title: "ಜೆಲ್ಲಿಫಿಶ್ ಡಂಕು",
    icon: "🌊",
    category: "bites",
    description: "ಜೆಲ್ಲಿಫಿಶ್ ಸ್ಪರ್ಶದಿಂದ ಚರ್ಮದಲ್ಲಿ ಸುಡುವಿಕೆ ಅಥವಾ ನೋವು",
    steps: [
      "ಪ್ರದೇಶವನ್ನು ಸಮುದ್ರದ ನೀರಿನಿಂದ ತೊಳೆಯಿರಿ (ತಾಜಾ ನೀರು ಬೇಡ).",
      "ಟೆಂಟಾಕಲ್‌ಗಳನ್ನು ಪಿಂಚಿನಿಂದ ತೆಗೆಯಿರಿ.",
      "ಗಾಯವನ್ನು 20 ನಿಮಿಷ ಬಿಸಿ ನೀರಿನಲ್ಲಿ ಮುಳುಗಿಸಿ.",
      "ಕೆಲವು ಪ್ರಭೇದಗಳಿಗೆ ವಿನೇಗರ್ ಹಚ್ಚಬಹುದು.",
      "ತೀವ್ರ ನೋವಿದ್ದರೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ."
    ],
    warning: "ತಾಜಾ ನೀರು ಬಳಸದಿರಿ — ವಿಷ ಸಕ್ರಿಯವಾಗಬಹುದು.",
    note: "ಪ್ರತಿ ಜೆಲ್ಲಿಫಿಶ್‌ಗೆ ಚಿಕಿತ್ಸೆ ವಿಭಿನ್ನವಾಗಿರಬಹುದು."
  },
  {
    id: 60,
    title: "ಬಿಸಿ ನೀರು ಅಥವಾ ಆವಿಯಿಂದ ಸುಡು ಗಾಯ",
    icon: "♨️",
    category: "burns",
    description: "ಬಿಸಿ ನೀರು ಅಥವಾ ಆವಿಯಿಂದ ಚರ್ಮ ಸುಡುವುದು",
    steps: [
      "ಗಾಯವನ್ನು 20 ನಿಮಿಷ ತಣ್ಣೀರಿನಲ್ಲಿ ತೊಳೆಯಿರಿ.",
      "ಕಟ್ಟಿದ ಬಟ್ಟೆ ಮತ್ತು ಆಭರಣ ತೆಗೆದುಹಾಕಿ.",
      "ಬುಬುಳಗಳನ್ನು ಒಡೆಸಬೇಡಿ.",
      "ಶುದ್ಧ ನಾನ್-ಸ್ಟಿಕ್ ಪಟ್ಟಿ ಹಾಕಿ.",
      "ಬೃಹತ್ ಸುಡಿಗೆ ತುರ್ತು ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ."
    ],
    warning: "ಹಲ್ಲು ಪೇಸ್ಟ್ ಅಥವಾ ಎಣ್ಣೆ ಹಚ್ಚಬೇಡಿ.",
    note: "ತಕ್ಷಣ ತಣ್ಣೀರು ಬಳಸಿ ನೋವು ಕಡಿಮೆ ಮಾಡಬಹುದು."
  }
];


        // --- YOUR TASK ---
        // Create arrays for Tamil and Malayalam and add them to languageData
        const emergencies_ta = [
            // --- YOUR TASK ---
            // { id: 1, title: "சிபிஆர் (மாரடைப்பு)", ... (all steps in Tamil) },
            // { id: 2, title: "மூச்சுத் திணறல்", ... (all steps in Tamil) },
            // ... and so on for all 60
        ];
        const emergencies_ml = [
            // --- YOUR TASK ---
            // { id: 1, title: "സിപിആർ (ഹൃദയസ്തംഭനം)", ... (all steps in Malayalam) },
            // { id: 2, title: "ശ്വാസം മുട്ടൽ", ... (all steps in Malayalam) },
            // ... and so on for all 60
        ];
        
        // --- Main Language Data Object ---
        const languageData = {
            en: emergencies_en,
            hi: emergencies_hi,
            kn: emergencies_kn,
            ta: emergencies_ta, 
            ml: emergencies_ml
        };

        // --- Keyword Matchers for Chatbot ---
        const keywordMatchers = {
            en: [
                { keys: ["cpr", "cardiac arrest", "heart stop", "no pulse"], id: 1 },
                { keys: ["choking", "heimlich", "can't breathe"], id: 2 },
                { keys: ["bleeding", "severe bleed", "cut", "artery"], id: 3 },
                { keys: ["burn", "fire", "scald"], id: 4 },
                { keys: ["fracture", "broken bone", "break"], id: 5 },
                { keys: ["heart attack", "chest pain"], id: 6 },
                { keys: ["stroke", "fast", "face droop"], id: 7 },
                // --- YOUR TASK ---
                // Add keywords for all 60 IDs here for English
            ],
            hi: [
                { keys: ["सीपीआर", "दिल का दौरा", "पल्स नहीं", "हृदय"], id: 1 },
                { keys: ["दम घुटना", "गला", "अटक गया"], id: 2 },
                { keys: ["जलना", "आग", "गर्म पानी"], id: 4 },
                { keys: ["दिल का दौरा", "सीने में दर्द"], id: 6 },
                { keys: ["स्ट्रोक", "चेहरा टेढ़ा"], id: 7 },
                // --- YOUR TASK ---
                // Add Hindi keywords for all other IDs
            ],
            kn: [
                { keys: ["ಸಿಪಿಆರ್", "ಹೃದಯ ಸ್ತಂಭನ", "ನಾಡಿಲ್ಲ", "ಹೃದಯ"], id: 1 },
                { keys: ["ಉಸಿರುಗಟ್ಟುವಿಕೆ", "ಗಂಟಲು", "ಸಿಕ್ಕಿಹಾಕಿಕೊಂಡಿದೆ"], id: 2 },
                { keys: ["ಸುಟ್ಟಗಾಯ", "ಬೆಂಕಿ", "ಸುಡು"], id: 4 },
                { keys: ["ಹೃದಯಾಘಾತ", "ಎದೆ ನೋವು"], id: 6 },
                { keys: ["ಸ್ಟ್ರೋಕ್", "ಮುಖ ವಕ್ರ"], id: 7 },
                // --- YOUR TASK ---
                // Add Kannada keywords for all other IDs
            ],
            ta: [
                // --- YOUR TASK ---
                // Add Tamil keywords for all other IDs
                // { keys: ["சிபிஆர்", "மாரடைப்பு"], id: 1 },
                // { keys: ["மூச்சுத் திணறல்"], id: 2 },
            ],
            ml: [
                // --- YOUR TASK ---
                // Add Malayalam keywords for all other IDs
                // { keys: ["സിപിആർ", "ഹൃദയാഘാതം"], id: 1 },
                // { keys: ["ശ്വാസം മുട്ടൽ"], id: 2 },
            ]
        };

        // =================================================================
        // == 2. CORE FUNCTIONS (MODIFIED FOR MULTILINGUAL)
        // =================================================================

        let currentCategory = 'all';

        function changeLanguage() {
            const langSelector = document.getElementById('lang-switcher');
            currentLang = langSelector.value;
            
            const ui = uiStrings[currentLang] || uiStrings['en'];
            document.getElementById('searchBox').placeholder = ui.searchPlaceholder;
            document.getElementById('emergencyBtn').innerHTML = ui.emergencyBtn;
            document.getElementById('askAIBtn').innerHTML = ui.askAIBtn;
            document.getElementById('chatHeaderTitle').innerHTML = ui.chatHeader;
            document.getElementById('chatInput').placeholder = ui.chatInputPlaceholder;

            const categoriesContainer = document.getElementById('categoriesContainer');
            categoriesContainer.innerHTML = '';
            
            const categories = ui.categories || uiStrings['en'].categories;
            for (const key in categories) {
                const btn = document.createElement('button');
                btn.className = 'category-btn';
                btn.textContent = categories[key];
                btn.onclick = (function(categoryKey) {
                    return function() {
                        filterByCategory(categoryKey);
                    };
                })(key);
                if (key === 'all') btn.classList.add('active');
                categoriesContainer.appendChild(btn);
            }

            currentCategory = 'all';
            const currentData = languageData[currentLang] || [];
            displayEmergencies(currentData);
            
            resetChat();
        }

        function resetChat() {
            const chatMessages = document.getElementById('chatMessages');
            if (chatMessages) chatMessages.innerHTML = '';

            const ui = uiStrings[currentLang] || uiStrings['en'];
            addChatMessage(ui.welcome, 'bot');
            
            const qqDiv = document.createElement('div');
            qqDiv.className = 'quick-questions';
            ui.quickQuestions.forEach(item => {
                const qBtn = document.createElement('div');
                qBtn.className = 'quick-question';
                qBtn.textContent = item.text;
                qBtn.onclick = () => askQuestion(item.q);
                qqDiv.appendChild(qBtn);
            });
            
            const qqWrapper = document.createElement('div');
            qqWrapper.className = 'quick-questions-container';
            qqWrapper.appendChild(qqDiv);
            chatMessages.appendChild(qqWrapper);
        }

        function displayEmergencies(list) {
            const container = document.getElementById('emergencyCards');
            container.innerHTML = '';
            if (!list || list.length === 0) {
                container.innerHTML = `<p style="text-align: center; grid-column: 1 / -1;">Translations for this language are not yet available. Please select English.</p>`;
                return;
            }
            
            list.forEach((e, i) => {
                const card = document.createElement('div');
                card.className = 'emergency-card';
                card.style.animationDelay = `${i * 0.05}s`;
                card.onclick = (function(emergencyData) {
                    return function() {
                        showDetails(emergencyData);
                    };
                })(e);
                card.innerHTML = `
                    <div class="card-icon">${e.icon}</div>
                    <h3 class="card-title">${e.title}</h3>
                    <p class="card-description">${e.description}</p>`;
                container.appendChild(card);
            });
        }

        function filterByCategory(cat) {
            currentCategory = cat;
            const buttons = document.querySelectorAll('.category-btn');
            buttons.forEach(b => b.classList.remove('active'));
            
            const allCategories = (uiStrings[currentLang] || uiStrings['en']).categories;
            const catText = allCategories[cat];
            buttons.forEach(b => {
                if(b.textContent === catText) {
                    b.classList.add('active');
                }
            });
            
            const currentData = languageData[currentLang] || [];
            if (currentData.length === 0) {
                displayEmergencies([]);
                return;
            }
            
            const filteredList = cat === 'all' ? currentData : currentData.filter(e => e.category === cat);
            displayEmergencies(filteredList);
        }

        function searchEmergencies() {
            const q = document.getElementById('searchBox').value.toLowerCase();
            const currentData = languageData[currentLang] || [];
            
            if (currentData.length === 0) {
                displayEmergencies([]);
                return;
            }
            
            const f = currentData.filter(e =>
                e.title.toLowerCase().includes(q) ||
                e.description.toLowerCase().includes(q) ||
                (e.category && e.category.toLowerCase().includes(q))
            );
            displayEmergencies(f);
        }

        // --- MODIFIED: showDetails ---
        // This function now uses the uiStrings object
        // --- MODIFIED: showDetails ---
        // This function now uses the uiStrings object
        // --- MODIFIED: showDetails ---
        // This function now uses the uiStrings object
        function showDetails(e) {
            closeChat();
            const modal = document.getElementById('modal');
            const content = document.getElementById('modalContent');
            const ui = uiStrings[currentLang] || uiStrings['en'];
            
            // --- VIDEO INJECTION START ---
            let videoHtml = '';
            
            // Create a video map once
const videoMap = {
    1: "./videos/CPR.mp4",
    2: "./videos/choking.mp4",
    3: "./videos/severe bleeding.mp4",
    5: "./videos/fractures.mp4",
    6: "./videos/cpr.mp4",
    7: "./videos/stroke.mp4",
    9: "./videos/poisoning.mp4",
    13: "./videos/electric shock.mp4",
    16: "./videos/snake bite.mp4",
    17: "./videos/insect bite.mp4",
    18: "./videos/shock.mp4",
    19: "./videos/asthma.mp4",
    23: "./videos/sprains strains.mp4",
    24: "./videos/nose bleeding.mp4",
    25: "./videos/bites stings.mp4",
    26: "./videos/spinal injury.mp4",
    27: "./videos/tooth injury.mp4",
    33: "./videos/panic attack.mp4",
    35: "./videos/chemical burn.mp4",
    45: "./videos/back pain.mp4",
    49: "./videos/blister.mp4",
    55: "./videos/carbon monoxide poisoning.mp4",
    56: "./videos/electric burns.mp4",
    57: "./videos/smoke inhalation.mp4",
    58: "./videos/dog bite.mp4",
};

// Then use this simple logic:
if (videoMap[e.id]) {
    videoHtml = `
        <video width="100%" controls style="border-radius: 10px; margin-bottom: 20px; background: #000;">
            <source src="${videoMap[e.id]}" type="video/mp4">
            Your browser does not support the video tag.
        </video>
    `;
}

            // --- VIDEO INJECTION END ---

            let preventionTip = generatePreventionTip(e.title);
            content.innerHTML = `
                <h2>${e.icon} ${e.title}</h2>
                
                ${videoHtml} 
                
                <p style="margin-bottom:20px;color:rgba(255,255,255,0.85);">${e.description}</p>
                <h3 style="color:var(--secondary-color);margin-bottom:15px;">${ui.modalSteps}</h3>
                <ol class="steps">${e.steps.map(s=>`<li class="step">${s}</li>`).join('')}</ol>
                ${e.warning?`<div class="warning"><strong>${ui.modalWarning}</strong> ${e.warning}</div>`:''}
                ${e.note?`<div class="important-note"><strong>${ui.modalNote}</strong> ${e.note}</div>`:''}
                <div class="important-note"><strong>${ui.modalPrevention}</strong> ${preventionTip}</div>
            `;
            modal.classList.add('active');
        }

        function closeModal() {
            document.getElementById('modal').classList.remove('active');
        }

                function showEmergencyNumbers() {
            closeChat(); 
            const modal = document.getElementById('modal'); 
            const content = document.getElementById('modalContent'); 
            // This modal is now updated with clickable 'tel:' links
            content.innerHTML = `
                <h2>📞 Emergency Contact Numbers</h2>

                <div class="important-note" style="background: rgba(52, 152, 219, 0.2); border-left: 4px solid var(--secondary-color);">
                    <strong>Your Location (for Emergency Services):</strong>
                    <p id="location-display" style="margin-top: 5px; font-size: 0.95rem;">Click the button to get your current coordinates.</p>
                    <button class="category-btn" style="margin-top: 10px; background: var(--secondary-color);" onclick="getLocation()">
                        📍 Get My Location
                    </button>
                </div>
                <div class="emergency-numbers">
                    <h3>Emergency Services</h3>
              
       <div class="number-grid">
                        <div class="number-card">
                            <h3>General Emergency</h3>
                            <p><a href="tel:112" style="color: inherit; text-decoration: none;">112</a></p>
           
              </div>
                        <div class="number-card">
                            <h3>Ambulance</h3>
                            <p>
                                <a href="tel:102" style="color: inherit; text-decoration: none;">102</a> / 
                                <a href="tel:108" style="color: inherit; text-decoration: none;">108</a>
                            </p>
    
                     </div>
                        <div class="number-card">
                            <h3>Poison Control</h3>
                          
   <p><a href="tel:1800116777" style="color: inherit; text-decoration: none;">1800-116-777</a></p>
                        </div>
                        <div class="number-card">
                            <h3>Fire Department</h3>
                    
        <p><a href="tel:101" style="color: inherit; text-decoration: none;">101</a></p>
                        </div>
                        <div class="number-card">
                            <h3>Police</h3>
               
              <p><a href="tel:100" style="color: inherit; text-decoration: none;">100</a></p>
                        </div>
                        <div class="number-card">
                            <h3>Women's Helpline</h3>
         
                    <p><a href="tel:1091" style="color: inherit; text-decoration: none;">1091</a></p>
                        </div>
                        <div class="number-card">
                            <h3>Child Helpline</h3>
   
                          <p><a href="tel:1098" style="color: inherit; text-decoration: none;">1098</a></p>
                        </div>
                    </div>
                    
           
        <h3 style="margin-top: 30px;">International Emergency Numbers</h3>
                    <div class="number-grid">
                        <div class="number-card">
                            <h3>India</h3>
             
                <p><a href="tel:112" style="color: inherit; text-decoration: none;">112</a></p>
                        </div>
                        <div class="number-card">
                            <h3>Europe</h3>
        
                     <p><a href="tel:112" style="color: inherit; text-decoration: none;">112</a></p>
                        </div>
                        <div class="number-card">
                            <h3>UK</h3>
   
                          <p><a href="tel:999" style="color: inherit; text-decoration: none;">999</a></p>
                        </div>
                        <div class="number-card">
                          
   <h3>Australia</h3>
                            <p><a href="tel:000" style="color: inherit; text-decoration: none;">000</a></p>
                        </div>
                        <div class="number-card">
                             <h3>USA</h3>
                            <p><a href="tel:911" style="color: inherit; text-decoration: none;">911</a></p>
                        </div>
                    </div>
                    
 
                   <div class="important-note" style="margin-top: 20px;">
                        <strong>Remember:</strong> Stay calm, provide clear location, describe the emergency, follow dispatcher instructions, don't hang up unless told to do so.
 </div>
                </div>
            `;
            modal.classList.add('active');
        }

        // =================================================================
        // == 3.5. NEW LOCATION FUNCTION
        // =================================================================
        function getLocation() {
            const display = document.getElementById('location-display');
            
            // Check if Geolocation is supported
            if (!navigator.geolocation) {
                display.innerHTML = "Geolocation is not supported by your browser.";
                return;
            }

            display.innerHTML = "Fetching location... Please approve the request.";

            // Success callback
            function success(position) {
                const latitude  = position.coords.latitude;
                const longitude = position.coords.longitude;
                
                display.innerHTML = `
                    <strong style="color: var(--success-color);">Location Found:</strong><br>
                    <strong>Latitude:</strong> ${latitude.toFixed(6)}<br>
                    <strong>Longitude:</strong> ${longitude.toFixed(6)}<br>
                    <a href="https://www.google.com/maps?q=${latitude},${longitude}" target="_blank" style="color: white; margin-top: 5px; display:inline-block; text-decoration: underline;">
                        View on Google Maps
                    </a>
                `;
            }

            // Error callback
            function error(err) {
                let message = `<strong style="color: var(--primary-color);">Error:</strong> `;
                switch(err.code) {
                    case err.PERMISSION_DENIED:
                        message += "You denied the request for Geolocation.";
                        break;
                    case err.POSITION_UNAVAILABLE:
                        message += "Location information is unavailable.";
                        break;
                    case err.TIMEOUT:
                        message += "The request to get user location timed out.";
                        break;
                    default:
                        message += "An unknown error occurred.";
                        break;
                }
                display.innerHTML = message;
            }

            // Request the location
            navigator.geolocation.getCurrentPosition(success, error, { 
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            });
        }

        // =================================================================
        // == 3. CHATBOT CORE (MODIFIED FOR MULTILINGUAL)
        // =================================================================
        let lastTopic = null;

        function toggleChat() {
    const chat = document.querySelector('.chat-widget');
    chat.classList.toggle('active');
    const chatMessages = document.querySelector('.chat-messages');
    if (chat.classList.contains('active') && chatMessages.childElementCount === 0) {
        appendMessage(uiStrings[currentLang].welcome, 'bot');
    }
}

        function closeChat() {
            const chat = document.getElementById('chatWidget');
            if (chat) chat.classList.remove('active');
        }
        function handleChatKeypress(e){ if(e.key==='Enter') sendMessage(); }
        function askQuestion(q){ document.getElementById('chatInput').value=q; sendMessage(); }

        function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    if (!message) return;

    appendMessage(message, 'user');
    input.value = '';

    setTimeout(() => {
        appendMessage(uiStrings[currentLang].typing, 'bot');
    }, 300);

    setTimeout(() => {
        document.querySelectorAll('.chat-message.bot').forEach(el => {
            if (el.textContent === uiStrings[currentLang].typing) el.remove();
        });
        const reply = getAIResponse(message);
        appendMessage(reply, 'bot');
    }, 1200);
}

function appendMessage(text, sender) {
    const container = document.querySelector('.chat-messages');
    const msg = document.createElement('div');
    msg.className = `chat-message ${sender}`;
    msg.innerHTML = text.replace(/\n/g, '<br>');
    container.appendChild(msg);
    container.scrollTop = container.scrollHeight;
}

        function addChatMessage(text,sender){
            const c=document.getElementById('chatMessages');
            
            const oldQQ = c.querySelector('.quick-questions-container');
            if(oldQQ) oldQQ.remove();

            const m=document.createElement('div');
            m.className=`chat-message ${sender}`;
            m.textContent=text;
            c.appendChild(m);
            c.scrollTop=c.scrollHeight;
        }
        function addTypingIndicator(){
            const c=document.getElementById('chatMessages');
            const i=document.createElement('div');
            i.className='chat-message bot typing';
            i.textContent = (uiStrings[currentLang] || uiStrings['en']).typing;
            c.appendChild(i);
            c.scrollTop=c.scrollHeight;
        }
        function removeTypingIndicator(){
            const t=document.querySelector('.chat-message.typing');
            if(t) t.remove();
        }

        function generateResponse(input){
            const q=input.toLowerCase();
            lastTopic=q;
            
            const ui = uiStrings[currentLang] || uiStrings['en'];
            const currentEmergencies = languageData[currentLang] || [];
            const currentMatchers = keywordMatchers[currentLang] || [];

            for (const matcher of currentMatchers) {
                if (matcher.keys.some(key => q.includes(key))) {
                    const emergency = currentEmergencies.find(e => e.id === matcher.id);
                    if (emergency) {
                        return formatEmergency(emergency);
                    }
                }
            }

            if(q.includes('what if') && lastTopic){ 
                return ui.followUp;
            }

            if(q.includes('medicine') || q.includes('tablet') || q.includes('दवा') || q.includes('ಔಷಧ') || q.includes('மருந்து') || q.includes('മരുന്ന്'))
                return ui.medicine;
            if(q.includes('prevent') || q.includes('avoid') || q.includes('रोकथाम') || q.includes('ತಡೆಗಟ್ಟುವಿಕೆ') || q.includes('தடுப்பு') || q.includes('തടയാൻ'))
                return ui.prevention;
            if(q.includes('hello') || q.includes('hi') || q.includes('hey') || q.includes('नमस्ते') || q.includes('ನಮಸ್ಕಾರ') || q.includes('வணக்கம்') || q.includes('ഹലോ'))
                return ui.greeting;
            if(q.includes('thank') || q.includes('धन्यवाद') || q.includes('ಧನ್ಯವಾದ') || q.includes('நன்றி') || q.includes('നന്ദി'))
                return ui.thanks;

            const tips = ui.generalTips;
            return tips[Math.floor(Math.random()*tips.length)];
        }

        // --- MODIFIED: formatEmergency ---
        // This function now uses the uiStrings object
        function formatEmergency(e){
            const ui = uiStrings[currentLang] || uiStrings['en'];
            
            let txt=`${e.icon} ${e.title}\n\n${e.description}\n\n${ui.modalSteps}\n`;
            e.steps.forEach((s,i)=>txt+=`${i+1}. ${s}\n`);
            if(e.warning) txt+=`\n${ui.modalWarning} ${e.warning}`;
            if(e.note) txt+=`\n${ui.modalNote} ${e.note}`;
            
            let preventionTip = generatePreventionTip(e.title);
            txt+=`\n${ui.modalPrevention} ${preventionTip}`;
            txt+=`\n${ui.chatCallHelp} ${ui.chatCallHelpCondition}`;
            return txt;
        }

        function generatePreventionTip(topic){
            const t=topic.toLowerCase();
            
            // Hindi checks
            if(t.includes('जलना')) return "गर्म वस्तुओं और तरल पदार्थों को बच्चों से दूर रखें, सुरक्षात्मक दस्तानों का उपयोग करें।";
            if(t.includes('दम घुटना')) return "खाना अच्छे से चबाएं, छोटे खिलौनों को बच्चों से दूर रखें।";
            
            // Kannada checks
            if(t.includes('ಸುಟ್ಟಗಾಯ')) return "ಬಿಸಿ ವಸ್ತುಗಳನ್ನು ಮತ್ತು ದ್ರವಗಳನ್ನು ಮಕ್ಕಳಿಂದ ದೂರವಿಡಿ, ರಕ್ಷಣಾತ್ಮಕ ಕೈಗವಸುಗಳನ್ನು ಬಳಸಿ.";
            if(t.includes('ಉಸಿರುಗಟ್ಟುವಿಕೆ')) return "ಆಹಾರವನ್ನು ಚೆನ್ನಾಗಿ ಅಗಿಯಿರಿ, ಸಣ್ಣ ಆಟಿಕೆಗಳನ್ನು ಮಕ್ಕಳಿಂದ ದೂರವಿಡಿ.";
            
            // English checks (fallback)
            if(t.includes('burn')) return "Keep hot objects & liquids away from children, use protective gloves, avoid direct flame exposure.";
            if(t.includes('chok')) return "Chew food well, keep small toys away from children.";
            if(t.includes('bleed')||t.includes('cut')) return "Use gloves when handling sharp tools and keep knives safely stored.";
            if(t.includes('fracture')||t.includes('bone')) return "Use safety gear during sports, avoid running on slippery surfaces.";
            if(t.includes('poison')) return "Keep medicines, cleaning agents, and chemicals out of children’s reach.";
            if(t.includes('drown')) return "Supervise children near water and learn rescue breathing.";
            
            return "Practice general safety, hygiene, and awareness in all environments.";
        }

        // =================================================================
        // == 4. EVENT LISTENERS
        // =================================================================
        
        window.onload = () => changeLanguage();

        window.onclick=e=>{
            const modal=document.getElementById('modal');
            if(e.target===modal) closeModal();
        };
        document.addEventListener('keydown',e=>{
            if(e.key==='Escape'){ closeModal(); closeChat(); }
        });

        // ==========================================
// CHATBOT ENGINE (IMPROVED)
// ==========================================
// ==========================================
// CHATBOT ENGINE (IMPROVED)
// ==========================================
function getAIResponse(userInput) {
    let q = userInput.toLowerCase();
    let lang = currentLang;
    const ui = uiStrings[lang] || uiStrings['en'];

    // --- Handle greetings ---
    // Combined with the check from your *other* (unused) function for better matching
    if (q.includes('hello') || q.includes('hi') || q.includes('hey') || q.includes('नमस्ते') || q.includes('ನಮಸ್ಕಾರ') || q.includes('வணக்கம்') || q.includes('ഹലോ')) 
        return ui.greeting;
    if (q.includes('thank') || q.includes('धन्यवाद') || q.includes('ಧನ್ಯವಾದ') || q.includes('நன்றி') || q.includes('നന്ദി'))
        return ui.thanks;
    
    // --- Search emergencies for relevant topic ---
    // This is the critical fix:
    const currentData = languageData[lang] || emergencies_en; // Get data for current lang, or fallback to English
    
    const topic = currentData.find(e => 
        e.title.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q) ||
        q.includes(e.title.split(' ')[0].toLowerCase().replace('(', '')) // Added simple word match
    );

    if (topic) {
        // Use the formatting from your *other* function (formatEmergency)
        // as it is cleaner and already uses UI strings
        return formatEmergency(topic);
    }

    // --- General queries ---
    if (q.includes("first aid") || q.includes("emergency") || q.includes("प्राथमिक चिकित्सा") || q.includes("ಪ್ರಥಮ ಚಿಕಿತ್ಸೆ")) {
        return ui.welcome + "\n\n" + ui.generalTips.join("\n");
    }
    
    // --- Fallback queries from your other function ---
    if(q.includes('medicine') || q.includes('tablet') || q.includes('दवा') || q.includes('ಔಷಧ') || q.includes('மருந்து') || q.includes('മരുന്ന്'))
        return ui.medicine;
    if(q.includes('prevent') || q.includes('avoid') || q.includes('रोकथाम') || q.includes('ತಡೆಗಟ್ಟುವಿಕೆ') || q.includes('த தடுப்பு') || q.includes('തടയാൻ'))
        return ui.prevention;

    // --- Fallback response ---
    const tips = ui.generalTips;
    return tips[Math.floor(Math.random()*tips.length)]; // Return a random general tip
}

