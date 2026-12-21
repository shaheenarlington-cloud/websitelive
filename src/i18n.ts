import { useEffect, useState } from 'react';

export type Language = 'en' | 'bn';

const dictionary: Record<string, string> = {
  'Services': 'সেবাসমূহ',
  'Work': 'কাজের নমুনা',
  'Process': 'কাজের প্রক্রিয়া',
  'About': 'আমাদের সম্পর্কে',
  'Home': 'হোম',
  'Book': 'বুকিং',
  'Book Free Call': 'বিনামূল্যে কথা বলুন',
  'Book Free': 'বিনামূল্যে বুক করুন',
  'Systems that keep working after you log off': 'আপনি অফলাইনে থাকলেও কাজ চালিয়ে যায়—এমন স্মার্ট সিস্টেম',
  'Practical automation, focused business software, and web applications built around the way your team works.': 'আপনার টিমের কাজের ধরন অনুযায়ী তৈরি ব্যবহারিক অটোমেশন, ব্যবসায়িক সফটওয়্যার ও ওয়েব অ্যাপ্লিকেশন।',
  'Discuss your project': 'আপনার প্রকল্প নিয়ে আলোচনা করুন',
  'All': 'সব',
  'Automation': 'অটোমেশন',
  'Software': 'সফটওয়্যার',
  'Web Apps': 'ওয়েব অ্যাপ',
  'Best for:': 'উপযোগী:',
  'Discuss this build': 'এই সমাধান নিয়ে আলোচনা করুন',
  'Explore our capabilities': 'আমাদের সক্ষমতাগুলো দেখুন',
  'A clear path forward': 'সামনে এগোনোর সুস্পষ্ট পথ',
  'From first conversation to handover': 'প্রথম আলোচনা থেকে হস্তান্তর পর্যন্ত',
  'Discover': 'অনুসন্ধান',
  'Understand the workflow and the problem to solve.': 'কাজের ধারা ও সমাধানযোগ্য সমস্যা বুঝে নেওয়া।',
  'Design': 'পরিকল্পনা',
  'Shape the approach, scope, and practical details.': 'পদ্ধতি, কাজের পরিধি ও বাস্তব দিকগুলো নির্ধারণ।',
  'Build': 'তৈরি',
  'Develop and check the agreed system.': 'সম্মত সিস্টেম তৈরি ও পরীক্ষা করা।',
  'Handover': 'হস্তান্তর',
  'Walk through the system and hand over documentation.': 'সিস্টেম বুঝিয়ে দেওয়া ও প্রয়োজনীয় ডকুমেন্ট হস্তান্তর।',
  'A useful handover': 'কার্যকর হস্তান্তর',
  'What you receive': 'আপনি যা পাবেন',
  'Working system': 'কার্যকর সিস্টেম',
  'Clear documentation': 'স্পষ্ট ডকুমেন্টেশন',
  'Handover walkthrough': 'সিস্টেম ব্যবহারের নির্দেশনা',
  'Support terms agreed before work starts': 'কাজ শুরুর আগে নির্ধারিত সাপোর্টের শর্ত',
  'Next step': 'পরবর্তী ধাপ',
  'Let’s make the work flow better.': 'চলুন, কাজের প্রবাহ আরও সহজ করি।',
  'Tell us what you need to improve or build, and we’ll discuss a practical next step.': 'আপনি কী উন্নত করতে বা তৈরি করতে চান জানান—আমরা বাস্তবসম্মত পরবর্তী পদক্ষেপ নিয়ে আলোচনা করব।',
  'Contact D4S': 'D4S-এর সাথে যোগাযোগ করুন',
  'Book 30 min Free Consultation': '৩০ মিনিটের বিনামূল্যের পরামর্শ নিন',

  // Home page
  'D4S systems that keep working after you log off': 'D4S-এর স্মার্ট সিস্টেম—আপনি অফলাইনে থাকলেও কাজ চলবে',
  'AI workflow automation, focused business software, and fast web applications built for teams in Bangladesh and beyond.': 'বাংলাদেশসহ বিশ্বের বিভিন্ন প্রতিষ্ঠানের জন্য AI-চালিত কাজের অটোমেশন, ব্যবসায়িক সফটওয়্যার ও দ্রুতগতির ওয়েব অ্যাপ্লিকেশন।',
  'Design For Solution · Dhaka': 'ডিজাইন ফর সল্যুশন · ঢাকা',
  'Services, Software & Web Apps': 'সেবা, সফটওয়্যার ও ওয়েব অ্যাপ',
  'One merged build list, ready to deploy': 'বাস্তবায়নের জন্য প্রস্তুত আমাদের সমন্বিত সমাধানসমূহ',
  'From workflow automation to LandFlow AI and D4S Tax Intelligence—explore every build and see what you get.': 'ওয়ার্কফ্লো অটোমেশন থেকে LandFlow AI ও D4S Tax Intelligence—আমাদের প্রতিটি সমাধান দেখুন এবং কী কী পাবেন জানুন।',
  'View all builds': 'সব সমাধান দেখুন',
  'Selected Outcomes': 'নির্বাচিত সাফল্য',
  'Calm systems, measurable relief': 'সুশৃঙ্খল সিস্টেম, পরিমাপযোগ্য সুফল',
  'See all outcomes': 'সব সাফল্য দেখুন',
  'Start Simply': 'সহজভাবে শুরু করুন',
  'Ready to remove repetitive work?': 'একই কাজ বারবার করা বন্ধ করতে প্রস্তুত?',
  'Bring one stubborn workflow or product idea to a free 30-minute consultation.': 'আপনার একটি জটিল কাজের ধারা বা পণ্যের ধারণা নিয়ে ৩০ মিনিটের বিনামূল্যের পরামর্শে আসুন।',
  'Free discovery consultation': 'বিনামূল্যে প্রাথমিক পরামর্শ',
  'Built in Bangladesh, shipping globally': 'বাংলাদেশে তৈরি, বিশ্বজুড়ে সেবা',
  'Systems designed to run after hours': 'কর্মঘণ্টার বাইরেও চালু রাখার উপযোগী সিস্টেম',
  'Services, software & web builds': 'সেবা, সফটওয়্যার ও ওয়েব সমাধান',

  // Services and product descriptions
  'End-to-end automated pipelines that capture leads, route approvals, and send follow-ups without manual chasing.': 'লিড সংগ্রহ, অনুমোদন যথাযথ ব্যক্তির কাছে পাঠানো এবং স্বয়ংক্রিয় ফলো-আপসহ সম্পূর্ণ কাজের ধারা—বারবার হাতে তাগাদা দেওয়ার প্রয়োজন নেই।',
  'Connect sales, delivery, finance, and reporting so daily operations run on predictable rails.': 'বিক্রয়, ডেলিভারি, অর্থ বিভাগ ও রিপোর্টিংকে যুক্ত করে প্রতিদিনের কার্যক্রমকে সুশৃঙ্খল ও পূর্বানুমানযোগ্য করুন।',
  'Extract structured data from invoices, PDFs, receipts, and scanned forms with verification rules.': 'যাচাইয়ের নিয়মসহ ইনভয়েস, PDF, রসিদ ও স্ক্যান করা ফর্ম থেকে সাজানো তথ্য সংগ্রহ করুন।',
  'Clean, merge, validate, and sync business datasets on schedule so numbers stay trustworthy.': 'নির্ধারিত সময়ে ব্যবসায়িক ডেটা পরিষ্কার, একত্র, যাচাই ও সিঙ্ক করে তথ্যের নির্ভরযোগ্যতা বজায় রাখুন।',
  'Structured land plot, deed tracking, verification, and buyer workflow software for real estate teams.': 'রিয়েল এস্টেট প্রতিষ্ঠানের জন্য জমির প্লট, দলিল, যাচাই ও ক্রেতা ব্যবস্থাপনার সমন্বিত সফটওয়্যার।',
  'Client document collection, VAT/tax return tracking, deadline calendars, and audit-ready filing logs.': 'ক্লায়েন্টের নথি সংগ্রহ, VAT ও আয়কর রিটার্ন ট্র্যাকিং, সময়সীমার ক্যালেন্ডার এবং অডিট-উপযোগী ফাইলিং রেকর্ড।',
  'Unified internal software for orders, projects, expenses, staff tasks, and owner summaries.': 'অর্ডার, প্রকল্প, খরচ, কর্মীদের কাজ ও মালিকের রিপোর্ট ব্যবস্থাপনার সমন্বিত সফটওয়্যার।',
  'Lead pipeline tracking paired with a branded client portal for files, updates, and approvals.': 'লিড ব্যবস্থাপনার পাশাপাশি ফাইল, অগ্রগতি ও অনুমোদনের জন্য নিজস্ব ব্র্যান্ডের ক্লায়েন্ট পোর্টাল।',
  'Fast point-of-sale checkout synced with real-time stock, suppliers, and multi-branch transfers.': 'রিয়েল-টাইম স্টক, সরবরাহকারী ও একাধিক শাখার মজুতের সঙ্গে সংযুক্ত দ্রুত POS বিক্রয় ব্যবস্থা।',
  'Employee records, attendance, leave requests, salary runs, and payslips without spreadsheet errors.': 'স্প্রেডশিটের ভুল ছাড়াই কর্মীর তথ্য, উপস্থিতি, ছুটির আবেদন, বেতন ও পে-স্লিপ ব্যবস্থাপনা।',
  'Admissions, student attendance, fee collection, exam results, and parent notices in one place.': 'ভর্তি, শিক্ষার্থীর উপস্থিতি, ফি সংগ্রহ, পরীক্ষার ফলাফল ও অভিভাবকের নোটিশ—সব এক জায়গায়।',
  'Appointments, patient queues, digital prescriptions, lab notes, and billing built for speed.': 'দ্রুত ব্যবস্থাপনার জন্য অ্যাপয়েন্টমেন্ট, রোগীর সিরিয়াল, ডিজিটাল প্রেসক্রিপশন, ল্যাব নোট ও বিলিং।',
  'Quotations, branded invoices, partial payments, tax lines, and overdue follow-up tracking.': 'কোটেশন, ব্র্যান্ডেড ইনভয়েস, আংশিক পেমেন্ট, করের হিসাব ও বকেয়া আদায়ের ফলো-আপ।',
  'Recurring plans, member renewals, grace periods, access gating, and churn visibility.': 'নিয়মিত সাবস্ক্রিপশন, সদস্য নবায়ন, অতিরিক্ত সময়, অ্যাক্সেস নিয়ন্ত্রণ ও গ্রাহক হারানোর প্রবণতা পর্যবেক্ষণ।',
  'Purpose-built browser applications engineered for reliability, fast load times, and clean UX.': 'নির্ভরযোগ্যতা, দ্রুত লোডিং ও সহজ ব্যবহার নিশ্চিত করে তৈরি প্রয়োজনভিত্তিক ওয়েব অ্যাপ্লিকেশন।',
  'Fast, mobile-first business websites engineered to earn trust and convert inquiries.': 'বিশ্বাসযোগ্যতা তৈরি ও গ্রাহকের যোগাযোগ বাড়ানোর জন্য দ্রুতগতির, মোবাইল-উপযোগী ব্যবসায়িক ওয়েবসাইট।',
  'Clean online storefronts with fast product browsing, cart checkout, and order tracking.': 'দ্রুত পণ্য দেখা, কার্টে অর্ডার, চেকআউট ও অর্ডার ট্র্যাকিংসহ সহজ অনলাইন স্টোর।',
  'Time-slot scheduling, availability rules, conflict prevention, and instant confirmations.': 'সময় নির্ধারণ, প্রাপ্যতার নিয়ম, একই সময়ে একাধিক বুকিং প্রতিরোধ ও তাৎক্ষণিক নিশ্চিতকরণ।',
  'Reliable Android apps for field staff, delivery teams, customers, and mobile operations.': 'মাঠপর্যায়ের কর্মী, ডেলিভারি টিম, গ্রাহক ও মোবাইল কার্যক্রমের জন্য নির্ভরযোগ্য অ্যান্ড্রয়েড অ্যাপ।',

  // Process page
  'Listen & Map': 'শুনুন ও কাজের ধারা বুঝুন',
  'Design the System': 'সিস্টেমের নকশা তৈরি',
  'Build in Calm Increments': 'ধাপে ধাপে সিস্টেম তৈরি',
  'Launch & Hand Over': 'চালু ও হস্তান্তর',
  'Plain-language scope summary': 'সহজ ভাষায় কাজের পরিধির সারাংশ',
  'Workflow bottleneck map': 'কাজের বাধাগুলোর মানচিত্র',
  'Clear timeline and milestone plan': 'স্পষ্ট সময়সূচি ও ধাপভিত্তিক পরিকল্পনা',
  'Interactive screen and data blueprint': 'ইন্টার‌্যাক্টিভ স্ক্রিন ও ডেটা পরিকল্পনা',
  'Role permissions and access outline': 'ব্যবহারকারীর ভূমিকা ও প্রবেশাধিকারের বিবরণ',
  'Confirmation of deliverables and cost': 'কাজের ফলাফল ও খরচ নিশ্চিতকরণ',
  'Working preview links each milestone': 'প্রতিটি ধাপে ব্যবহারযোগ্য প্রিভিউ লিংক',
  'Data migration or import testing': 'ডেটা স্থানান্তর বা ইমপোর্ট পরীক্ষা',
  'Mobile and desktop verification passes': 'মোবাইল ও ডেস্কটপে যাচাই',
  'Production launch and smoke checks': 'চূড়ান্ত সিস্টেম চালু ও প্রাথমিক পরীক্ষা',
  'Team walkthrough and clear documentation': 'টিমকে ব্যবহারবিধি দেখানো ও স্পষ্ট ডকুমেন্টেশন',
  'Post-launch tuning and support window': 'চালুর পর উন্নয়ন ও সহায়তার সময়সীমা',


  'Process audit and workflow blueprint': 'প্রক্রিয়া নিরীক্ষা ও কাজের ধারার নকশা',
  'Multi-step automated trigger and routing logic': 'বহু-ধাপের স্বয়ংক্রিয় ট্রিগার ও রাউটিং ব্যবস্থা',
  'Human-in-the-loop approval checkpoints': 'মানবীয় যাচাইসহ অনুমোদনের ধাপ',
  'Error alerts and fallback retry handling': 'ত্রুটি সতর্কতা ও পুনরায় চেষ্টা করার ব্যবস্থা',
  'Team handover guide and walkthrough session': 'টিমের জন্য হস্তান্তর নির্দেশিকা ও ব্যবহারিক সেশন',
  'Cross-department bottleneck map': 'বিভাগগুলোর কাজের বাধার মানচিত্র',
  'Automated task creation and SLA escalations': 'স্বয়ংক্রিয় কাজ তৈরি ও SLA অনুযায়ী অগ্রাধিকার বৃদ্ধি',
  'Scheduled executive status summaries': 'নির্ধারিত সময়ে ব্যবস্থাপনা সারসংক্ষেপ',
  'Centralized exception queue for manual review': 'ম্যানুয়াল যাচাইয়ের জন্য কেন্দ্রীয় ব্যতিক্রম তালিকা',
  'Post-launch stability tuning': 'চালুর পর সিস্টেমের স্থিতিশীলতা উন্নয়ন',
  'Document intake from email, upload, or shared folder': 'ইমেইল, আপলোড বা শেয়ার করা ফোল্ডার থেকে নথি গ্রহণ',
  'Structured field extraction and format normalization': 'নির্দিষ্ট তথ্য সংগ্রহ ও ফরম্যাট একরূপ করা',
  'Line-item math and duplicate detection checks': 'প্রতিটি আইটেমের হিসাব ও ডুপ্লিকেট শনাক্তকরণ',
  'Confidence threshold routing for manual verification': 'ম্যানুয়াল যাচাইয়ের জন্য নির্ভরযোগ্যতার সীমা অনুযায়ী পাঠানো',
  'Clean CSV, spreadsheet, or database export': 'পরিষ্কার CSV, স্প্রেডশিট বা ডেটাবেসে এক্সপোর্ট',
  'Automated scheduled data sync jobs': 'নির্ধারিত সময়ে স্বয়ংক্রিয় ডেটা সিঙ্ক',
  'Deduplication and validation rule sets': 'ডুপ্লিকেট অপসারণ ও যাচাইয়ের নিয়ম',
  'Historical snapshot archiving': 'পূর্ববর্তী ডেটার সংরক্ষণ',
  'Schema change and failed-run notifications': 'ডেটা কাঠামো পরিবর্তন ও ব্যর্থ কাজের নোটিফিকেশন',
  'Clear documentation for future maintenance': 'ভবিষ্যৎ রক্ষণাবেক্ষণের জন্য স্পষ্ট ডকুমেন্টেশন',
  'Plot and parcel inventory with ownership timeline': 'মালিকানার সময়রেখাসহ প্লট ও জমির তালিকা',
  'Deed, mutation, and document verification checklist': 'দলিল, নামজারি ও নথি যাচাইয়ের চেকলিস্ট',
  'Buyer reservation, installment, and receipt tracking': 'ক্রেতার বুকিং, কিস্তি ও রসিদ ট্র্যাকিং',
  'Automated payment due alerts and status updates': 'স্বয়ংক্রিয় বকেয়া পেমেন্ট সতর্কতা ও স্ট্যাটাস আপডেট',
  'Role-based access for legal, sales, and management': 'আইন, বিক্রয় ও ব্যবস্থাপনা বিভাগের জন্য ভূমিকা-ভিত্তিক প্রবেশাধিকার',
  'Client profile vault with registration and period records': 'নিবন্ধন ও সময়ভিত্তিক রেকর্ডসহ ক্লায়েন্ট প্রোফাইল সংরক্ষণ',
  'Monthly VAT and annual tax return workflow board': 'মাসিক VAT ও বার্ষিক আয়কর রিটার্ন ব্যবস্থাপনা বোর্ড',
  'Automated missing-document follow-up reminders': 'অনুপস্থিত নথির জন্য স্বয়ংক্রিয় অনুস্মারক',
  'Challan and submission receipt archive': 'চালান ও জমাদানের রসিদ সংরক্ষণ',
  'Partner review checklist and filing history': 'পার্টনারের পর্যালোচনা চেকলিস্ট ও ফাইলিং ইতিহাস',
  '2 – 4 weeks': '২–৪ সপ্তাহ',
  '2 – 5 weeks': '২–৫ সপ্তাহ',
  '3 – 6 weeks': '৩–৬ সপ্তাহ',
  '4 – 8 weeks': '৪–৮ সপ্তাহ',
  '4 – 7 weeks': '৪–৭ সপ্তাহ',
  '5 – 10 weeks': '৫–১০ সপ্তাহ',
  '5 – 9 weeks': '৫–৯ সপ্তাহ',

  'Outcomes': 'সাফল্যের উদাহরণ',
  'Example solutions & outcomes': 'সমাধান ও সাফল্যের উদাহরণ',
  'Real-world patterns showing how D4S Platform turns manual friction into calm, dependable workflows.': 'D4S Platform কীভাবে হাতে করা জটিল কাজকে সহজ, নির্ভরযোগ্য ও সুশৃঙ্খল প্রক্রিয়ায় রূপ দেয়—তার বাস্তব উদাহরণ।',
  'Filter outcomes by category': 'বিভাগ অনুযায়ী সাফল্যের উদাহরণ দেখুন',
  'Open': 'খুলুন',
  'How We Work': 'আমরা যেভাবে কাজ করি',
  'A calm, structured delivery process': 'সুশৃঙ্খল ও স্বচ্ছ বাস্তবায়ন প্রক্রিয়া',
  'Four clear stages from initial discovery call to production handover—so you always know what is being built and what happens next.': 'প্রাথমিক আলোচনা থেকে চূড়ান্ত হস্তান্তর পর্যন্ত চারটি সুস্পষ্ট ধাপ—কী তৈরি হচ্ছে এবং পরবর্তী পদক্ষেপ কী, তা আপনি সবসময় জানতে পারবেন।',
  'Start with Step 01': 'প্রথম ধাপ দিয়ে শুরু করুন',
  'Book a free 30-minute consultation to map your highest-leverage workflow.': 'আপনার সবচেয়ে গুরুত্বপূর্ণ কাজের ধারা চিহ্নিত করতে ৩০ মিনিটের বিনামূল্যের পরামর্শ নিন।',
  'About D4S Platform': 'D4S Platform সম্পর্কে',
  'Design For Solution': 'সমাধানের জন্য নকশা',
  'Dhaka': 'ঢাকা',
  'Founder · Design For Solution': 'প্রতিষ্ঠাতা · ডিজাইন ফর সল্যুশন',
  'Dhaka, Bangladesh': 'ঢাকা, বাংলাদেশ',
  'Expertise spans AI automation and modern web development, building from freelancer to agency to software company.': 'AI অটোমেশন ও আধুনিক ওয়েব ডেভেলপমেন্টে অভিজ্ঞতা—ফ্রিল্যান্স কাজ থেকে এজেন্সি এবং সফটওয়্যার প্রতিষ্ঠান গড়ে তোলার পথচলা।',
  'D4S Platform grew out of hands-on delivery for real businesses—solving repetitive operational headaches first, then turning repeatable wins into dependable software products. Every engagement stays direct, plain-spoken, and focused on outcomes your team actually feels after logging off.': 'বাস্তব প্রতিষ্ঠানের কাজ করতে গিয়ে D4S Platform-এর যাত্রা শুরু। প্রথমে দৈনন্দিন পুনরাবৃত্তিমূলক সমস্যার সমাধান, এরপর সফল ও পুনরাবৃত্তিযোগ্য সমাধানকে নির্ভরযোগ্য সফটওয়্যার পণ্যে রূপ দেওয়া। প্রতিটি কাজেই সরাসরি যোগাযোগ, সহজ ভাষা এবং বাস্তব ফলাফলের ওপর গুরুত্ব দেওয়া হয়।',
  'Clarity before complexity': 'জটিলতার আগে স্বচ্ছতা',
  'Simple flows survive real teams. We remove steps before automating them.': 'সহজ প্রক্রিয়াই বাস্তব টিমে কার্যকর থাকে। অটোমেশনের আগে অপ্রয়োজনীয় ধাপ বাদ দিই।',
  'Built to keep working': 'নিরবচ্ছিন্নভাবে কাজের উপযোগী',
  'Every system includes clear fallback paths, validation, and readable logs so nothing fails silently.': 'প্রতিটি সিস্টেমে বিকল্প ব্যবস্থা, যাচাই এবং সহজে বোঝা যায় এমন লগ থাকে—যাতে কোনো ত্রুটি নীরবে থেকে না যায়।',
  'Direct ownership': 'সরাসরি দায়িত্ব ও অংশগ্রহণ',
  'No noisy account layers—you collaborate directly with the people designing and shipping your build.': 'অপ্রয়োজনীয় মধ্যস্থতা নেই—যারা আপনার সমাধান ডিজাইন ও তৈরি করেন, তাদের সঙ্গেই সরাসরি কাজ করবেন।',
  'We start with a focused 30-minute consultation to understand where work slows down, what repeats manually, and what a calm outcome looks like for your team.': 'কোথায় কাজ ধীর হয়, কোন কাজ বারবার হাতে করতে হয় এবং আপনার টিমের জন্য ভালো ফলাফল কেমন হবে—তা বুঝতে ৩০ মিনিটের নির্দিষ্ট আলোচনার মাধ্যমে শুরু করি।',
  'Before writing production code, we lay out screen flows, data structure, approval checkpoints, and edge-case rules so nothing surprises you mid-build.': 'চূড়ান্ত কোড লেখার আগে স্ক্রিনের ধারা, ডেটার কাঠামো, অনুমোদনের ধাপ ও বিশেষ পরিস্থিতির নিয়ম নির্ধারণ করি—যাতে কাজ চলাকালে অপ্রত্যাশিত সমস্যা না হয়।',
  'We build in focused weekly milestones you can actually click through and test with real examples—not vague status slides.': 'অস্পষ্ট অগ্রগতি-প্রতিবেদনের বদলে প্রতি সপ্তাহে ব্যবহার ও বাস্তব উদাহরণ দিয়ে পরীক্ষার উপযোগী ধাপে ধাপে সিস্টেম তৈরি করি।',
  'We train your team, wire up monitoring and fallback paths, verify backups, and stay close through the first real-world cycles after go-live.': 'আপনার টিমকে প্রশিক্ষণ দিই, মনিটরিং ও বিকল্প ব্যবস্থা যুক্ত করি, ব্যাকআপ যাচাই করি এবং চালুর পর প্রথম বাস্তব ব্যবহারকালেও পাশে থাকি।',
  'VAT & Tax Firm Filing Automation': 'VAT ও কর প্রতিষ্ঠানের ফাইলিং অটোমেশন',
  'Real Estate Plot & Deed Verification': 'রিয়েল এস্টেট প্লট ও দলিল যাচাই',
  'Automated Lead Routing & Onboarding': 'স্বয়ংক্রিয় লিড বাছাই ও ক্লায়েন্ট অন্তর্ভুক্তি',
  'Multi-Branch Inventory & POS Rollout': 'একাধিক শাখায় ইনভেন্টরি ও POS চালু',
  'Clinic Serial Booking & Patient Intake': 'ক্লিনিক সিরিয়াল বুকিং ও রোগী নিবন্ধন',
  'Moved monthly document collection, return status tracking, and challan archiving out of scattered spreadsheets and chat threads into D4S Tax Intelligence.': 'মাসিক নথি সংগ্রহ, রিটার্নের অবস্থা ট্র্যাকিং ও চালান সংরক্ষণ বিচ্ছিন্ন স্প্রেডশিট ও চ্যাট থেকে D4S Tax Intelligence-এ একত্র করা হয়েছে।',
  'Replaced paper plot binders and manual installment ledgers with LandFlow AI so legal, sales, and management work from one accurate source.': 'কাগজের প্লট ফাইল ও হাতে রাখা কিস্তির হিসাবের বদলে LandFlow AI ব্যবহার করে আইন, বিক্রয় ও ব্যবস্থাপনা বিভাগকে একই নির্ভুল তথ্যভান্ডারে আনা হয়েছে।',
  'Connected website inquiries, qualification rules, consultation scheduling, and client onboarding checklists into one unattended workflow.': 'ওয়েবসাইটের অনুসন্ধান, যোগ্যতা যাচাই, পরামর্শের সময় নির্ধারণ ও ক্লায়েন্ট অন্তর্ভুক্তির চেকলিস্টকে একটি স্বয়ংক্রিয় প্রক্রিয়ায় যুক্ত করা হয়েছে।',
  'Unified counter checkout, warehouse stock transfers, supplier purchase orders, and daily closing cash summaries across all branches.': 'সব শাখার কাউন্টার বিক্রয়, গুদামের স্টক স্থানান্তর, সরবরাহকারীর ক্রয়াদেশ ও দৈনিক নগদ হিসাব একত্র করা হয়েছে।',
  'Streamlined appointment requests, serial pacing, digital patient intake, and reminder messages so reception stays calm during peak hours.': 'ব্যস্ত সময়েও রিসেপশনের কাজ সহজ রাখতে অ্যাপয়েন্টমেন্ট, সিরিয়াল ব্যবস্থাপনা, ডিজিটাল রোগী নিবন্ধন ও অনুস্মারক বার্তা সুশৃঙ্খল করা হয়েছে।',


  'Growing agencies, consultancies, and operations-heavy teams': 'বর্ধনশীল এজেন্সি, কনসালটেন্সি ও পরিচালনানির্ভর টিম',
  'Distribution businesses, multi-branch operators, and service firms': 'ডিস্ট্রিবিউশন ব্যবসা, একাধিক শাখার প্রতিষ্ঠান ও সেবাদানকারী সংস্থা',
  'Accounting practices, logistics teams, and real estate offices': 'অ্যাকাউন্টিং প্রতিষ্ঠান, লজিস্টিকস টিম ও রিয়েল এস্টেট অফিস',
  'Finance leads, e-commerce teams, and multi-channel businesses': 'অর্থ বিভাগের দায়িত্বশীল ব্যক্তি, ই-কমার্স টিম ও বহু-চ্যানেলের ব্যবসা',
  'Land developers, real estate agencies, and legal verification teams': 'ভূমি উন্নয়নকারী প্রতিষ্ঠান, রিয়েল এস্টেট এজেন্সি ও আইনগত যাচাই টিম',
  'VAT consultancies, tax practitioners, and accounting firms': 'VAT কনসালটেন্সি, কর পেশাজীবী ও হিসাবরক্ষণ প্রতিষ্ঠান',
  'SMEs replacing spreadsheets and disconnected chat threads': 'স্প্রেডশিট ও বিচ্ছিন্ন চ্যাটনির্ভরতা কমাতে চাওয়া ক্ষুদ্র ও মাঝারি প্রতিষ্ঠান',
  'Agencies, consultancies, legal firms, and B2B service providers': 'এজেন্সি, কনসালটেন্সি, আইন প্রতিষ্ঠান ও B2B সেবাদাতা',
  'Retail chains, pharmacies, hardware stores, and wholesalers': 'রিটেইল চেইন, ফার্মেসি, হার্ডওয়্যার দোকান ও পাইকারি ব্যবসা',
  'Companies with 15 to 500 staff across offices or branches': 'বিভিন্ন অফিস বা শাখায় ১৫–৫০০ কর্মী থাকা প্রতিষ্ঠান',
  'Schools, coaching centers, training institutes, and colleges': 'স্কুল, কোচিং সেন্টার, প্রশিক্ষণ প্রতিষ্ঠান ও কলেজ',
  'Private clinics, diagnostic centers, and specialist chambers': 'বেসরকারি ক্লিনিক, ডায়াগনস্টিক সেন্টার ও বিশেষজ্ঞ চিকিৎসকের চেম্বার',
  'Service firms, freelancers, agencies, and B2B suppliers': 'সেবাদানকারী প্রতিষ্ঠান, ফ্রিল্যান্সার, এজেন্সি ও B2B সরবরাহকারী',
  'SaaS founders, membership clubs, ISP/utility services, and retainers': 'SaaS প্রতিষ্ঠাতা, সদস্যভিত্তিক ক্লাব, ISP/ইউটিলিটি সেবা ও নিয়মিত চুক্তিভিত্তিক প্রতিষ্ঠান',
  'Founders and teams building a custom digital product': 'নিজস্ব ডিজিটাল পণ্য তৈরি করছেন এমন উদ্যোক্তা ও টিম',
  'Studios, agencies, consultants, and growing businesses': 'স্টুডিও, এজেন্সি, পরামর্শক ও বর্ধনশীল ব্যবসা',
  'D2C brands, retail stores, and specialty product sellers': 'D2C ব্র্যান্ড, রিটেইল স্টোর ও বিশেষায়িত পণ্য বিক্রেতা',
  'Consultants, clinics, salons, venues, and service studios': 'পরামর্শক, ক্লিনিক, সেলুন, ভেন্যু ও সেবাকেন্দ্র',
  'Field sales teams, delivery networks, and consumer services': 'মাঠপর্যায়ের বিক্রয় টিম, ডেলিভারি নেটওয়ার্ক ও ভোক্তাসেবা প্রতিষ্ঠান',

  // Common calls to action and labels
  'View details': 'বিস্তারিত দেখুন',
  'Learn more': 'আরও জানুন',
  'Get started': 'শুরু করুন',
  'Contact us': 'যোগাযোগ করুন',
  'Send message': 'বার্তা পাঠান',
  'Name': 'নাম',
  'Email': 'ইমেইল',
  'Phone': 'ফোন',
  'Company': 'প্রতিষ্ঠান',
  'Message': 'বার্তা',
  'Submit': 'জমা দিন',
  'Loading...': 'লোড হচ্ছে...',
  'Week 1': '১ম সপ্তাহ',
  'Week 1 – 2': '১ম–২য় সপ্তাহ',
  'Weeks 2 – 6': '২য়–৬ষ্ঠ সপ্তাহ',
  'Launch Week + Beyond': 'চালুর সপ্তাহ ও পরবর্তী সময়',
};

export function useLanguage() {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      return localStorage.getItem('d4s-language') === 'bn' ? 'bn' : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    const sync = (event: Event) => {
      const next = (event as CustomEvent<Language>).detail;
      setLanguageState(next === 'bn' ? 'bn' : 'en');
    };
    window.addEventListener('d4s-language-change', sync);
    return () => window.removeEventListener('d4s-language-change', sync);
  }, []);

  const setLanguage = (next: Language) => {
    try {
      localStorage.setItem('d4s-language', next);
    } catch {
      // Language switching still works for this session when storage is unavailable.
    }
    document.documentElement.lang = next === 'bn' ? 'bn-BD' : 'en';
    window.dispatchEvent(new CustomEvent('d4s-language-change', { detail: next }));
    setLanguageState(next);
  };

  const t = (value: string) => language === 'bn' ? (dictionary[value] || value) : value;
  return { language, setLanguage, t };
}
