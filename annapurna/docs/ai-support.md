# अन्नपूर्ण AI सपोर्ट (/ai)

ग्राहकले `annapurnasewa.com/ai` मा प्रश्न लेख्नुहुन्छ, AI ले यही Website को जानकारीबाट छोटो जवाफ दिन्छ: English मा सोधे English, अरू सबैलाई नेपाली।
WhatsApp Number कतै जोडिँदैन।

- जवाफ देखाउनुअघि System ले जाँच्छ: भाषा सही छ? रकम, Number र Link हाम्रै जानकारीको हो? (`lib/bot/guard.ts`)
- थाहा नभएको कुरामा "WhatsApp मा Team लाई सोध्नुहोस्" Button देखाउँछ। ग्राहकको प्रश्न सन्देशमा आफैँ लेखिन्छ।
- कुराकानी हामी कतै राख्दैनौँ।

## Vercel को Setting

| नाम | के हो |
|---|---|
| `ANTHROPIC_API_KEY` | platform.claude.com मा बनाएको Key। नराखे तयारी ११ विषयका निःशुल्क जवाफ मात्र चल्छन् |
| `AI_DAILY_LIMIT` | (चाहे मात्र) दिनको बढीमा कति AI जवाफ। नराखे 500 |
| `BOT_MODEL` | (चाहे मात्र) अर्को AI Model |

Key कसैलाई, Claude लाई पनि, नपठाउनुहोस्। आफैँ Vercel मा टाँसेर Redeploy गर्नुहोस्।

## खर्च नियन्त्रण

- एउटा Internet ठेगानाबाट घण्टामा 60, पूरै Website मा दिनमा 500 AI जवाफ। नाघे तयारी जवाफ चल्छ। यो गन्ती अन्दाजी हो।
- पक्का सीमा: platform.claude.com मा Credit किन्दा Auto-reload बन्द राख्ने। Credit सकिए AI रोकिन्छ, तयारी जवाफ चल्छ।
- एउटा कुराकानीमा ६ प्रश्नसम्म जवाफ, त्यसपछि WhatsApp मा Team कहाँ पठाउँछ (`MAX_QUESTIONS`, `lib/bot/web.ts`)।
- AI बन्द गर्न `ANTHROPIC_API_KEY` हटाएर Redeploy गर्ने।
