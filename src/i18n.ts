import { useEffect, useState } from 'react';
export type Language = 'en' | 'bn';
const dictionary: Record<string,string> = {
'Services':'সেবাসমূহ','Work':'কাজের নমুনা','Process':'কাজের প্রক্রিয়া','About':'আমাদের সম্পর্কে','Home':'হোম','Book':'বুকিং',
'Book Free Call':'বিনামূল্যে কথা বলুন','Book Free':'বিনামূল্যে বুক করুন',
'Systems that keep working after you log off':'আপনি অফলাইনে থাকলেও কাজ চালিয়ে যায়—এমন স্মার্ট সিস্টেম',
'Practical automation, focused business software, and web applications built around the way your team works.':'আপনার টিমের কাজের ধরন অনুযায়ী তৈরি ব্যবহারিক অটোমেশন, ব্যবসায়িক সফটওয়্যার ও ওয়েব অ্যাপ্লিকেশন।',
'Discuss your project':'আপনার প্রকল্প নিয়ে আলোচনা করুন','All':'সব','Automation':'অটোমেশন','Software':'সফটওয়্যার','Web Apps':'ওয়েব অ্যাপ',
'Best for:':'উপযোগী:','Discuss this build':'এই সমাধান নিয়ে আলোচনা করুন',
'Explore our capabilities':'আমাদের সক্ষমতাগুলো দেখুন','A clear path forward':'সামনে এগোনোর সুস্পষ্ট পথ',
'From first conversation to handover':'প্রথম আলোচনা থেকে হস্তান্তর পর্যন্ত',
'Discover':'অনুসন্ধান','Understand the workflow and the problem to solve.':'কাজের ধারা ও সমাধানযোগ্য সমস্যা বুঝে নেওয়া।',
'Design':'পরিকল্পনা','Shape the approach, scope, and practical details.':'পদ্ধতি, কাজের পরিধি ও বাস্তব দিকগুলো নির্ধারণ।',
'Build':'তৈরি','Develop and check the agreed system.':'সম্মত সিস্টেম তৈরি ও পরীক্ষা করা।',
'Handover':'হস্তান্তর','Walk through the system and hand over documentation.':'সিস্টেম বুঝিয়ে দেওয়া ও প্রয়োজনীয় ডকুমেন্ট হস্তান্তর।',
'A useful handover':'কার্যকর হস্তান্তর','What you receive':'আপনি যা পাবেন','Working system':'কার্যকর সিস্টেম',
'Clear documentation':'স্পষ্ট ডকুমেন্টেশন','Handover walkthrough':'সিস্টেম ব্যবহারের নির্দেশনা',
'Support terms agreed before work starts':'কাজ শুরুর আগে নির্ধারিত সাপোর্টের শর্ত',
'Next step':'পরবর্তী ধাপ','Let’s make the work flow better.':'চলুন, কাজের প্রবাহ আরও সহজ করি।',
'Tell us what you need to improve or build, and we’ll discuss a practical next step.':'আপনি কী উন্নত করতে বা তৈরি করতে চান জানান—আমরা বাস্তবসম্মত পরবর্তী পদক্ষেপ নিয়ে আলোচনা করব।',
'Contact D4S':'D4S-এর সাথে যোগাযোগ করুন','Book 30 min Free Consultation':'৩০ মিনিটের বিনামূল্যের পরামর্শ নিন'
};
export function useLanguage() {
 const [language,setLanguageState] = useState<Language>(() => { try { return localStorage.getItem('d4s-language') === 'bn' ? 'bn' : 'en'; } catch { return 'en'; } });
 useEffect(() => { const sync = (event: Event) => setLanguageState((event as CustomEvent<Language>).detail || 'en'); window.addEventListener('d4s-language-change',sync); return () => window.removeEventListener('d4s-language-change',sync); },[]);
 const setLanguage = (next:Language) => { try { localStorage.setItem('d4s-language',next); } catch {} document.documentElement.lang = next === 'bn' ? 'bn-BD' : 'en'; window.dispatchEvent(new CustomEvent('d4s-language-change',{detail:next})); setLanguageState(next); };
 const t = (value:string) => language === 'bn' ? (dictionary[value] || value) : value;
 return {language,setLanguage,t};
}
