<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:8E2DE2,100:00C9FF&height=220&section=header&text=RM%20GOATBOT&fontSize=70&fontColor=ffffff&animation=fadeIn" width="100%" alt="RM GOATBOT">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=22&pause=1000&color=8E2DE2&center=true&vCenter=true&width=420&lines=Powered+by+fca-rm;220%2B+Commands;AI+%7C+Games+%7C+Media+%7C+Economy;Made+by+Rahat+Mahmud" alt="typing">

<img src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f916/512.gif" width="42" alt=""> <img src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f525/512.gif" width="42" alt=""> <img src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f680/512.gif" width="42" alt=""> <img src="https://fonts.gstatic.com/s/e/notoemoji/latest/2728/512.gif" width="42" alt=""> <img src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f60e/512.gif" width="42" alt=""> <img src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f389/512.gif" width="42" alt="">

![Node](https://img.shields.io/badge/Node.js-22.x-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![FCA](https://img.shields.io/npm/v/fca-rm?style=for-the-badge&label=fca-rm&color=CB3837&logo=npm)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)
![Stars](https://img.shields.io/github/stars/maybe-rm/RM-GOATBOT?style=for-the-badge&color=yellow)

**আপনার Messenger গ্রুপের জন্য অল-ইন-ওয়ান চ্যাট বট**

</div>

---

## <img src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f31f/512.gif" width="30" alt=""> পরিচিতি

**RM GOATBOT** হলো Node.js-এ তৈরি একটি Facebook Messenger চ্যাট বট। GoatBot V2-এর কাঠামোর উপর এটি চলে, আর Facebook-এর সাথে যোগাযোগ করে [`fca-rm`](https://www.npmjs.com/package/fca-rm) লাইব্রেরি দিয়ে। গ্রুপ পরিচালনা থেকে গেম, AI, গান, ছবি এডিট, সবই এক বটে।

## <img src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f4a5/512.gif" width="30" alt=""> প্রধান ফিচার

| ফিচার | বিবরণ |
|---|---|
| 🧩 ২২০+ কমান্ড | প্রতিটি কমান্ড আলাদা ফাইল, সহজে যোগ বা বাদ দেওয়া যায় |
| 🤖 AI | চ্যাট, ছবি তৈরি, অনুবাদ ও ট্রান্সক্রিপশন |
| 👥 গ্রুপ ম্যানেজমেন্ট | ওয়েলকাম, লিভ, ওয়ার্ন, অ্যান্টি-আউট |
| 💰 ইকোনমি ও র‍্যাঙ্ক | ব্যালেন্স, ডেইলি বোনাস, লেভেল, লিডারবোর্ড |
| 🖥️ ড্যাশবোর্ড | ব্রাউজার থেকে সেটিং (ডিফল্ট পোর্ট 3000) |
| 🗄️ ডেটাবেস | SQLite বা MongoDB |
| 🌐 ভাষা | English ও Tiếng Việt |
| 🔁 অটো রিস্টার্ট | সংযোগ সমস্যায় পুনরায় চালুর অপশন |

## <img src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f3ae/512.gif" width="30" alt=""> কমান্ডের তালিকা (বাছাই)

ডিফল্ট prefix: `/`

<details>
<summary><b>👥 গ্রুপ</b></summary>

`adduser` `kick` `warn` `antiout` `antichangeinfobox` `approve` `rules` `setwelcome` `setleave` `tag` `all`

</details>

<details>
<summary><b>🤖 AI</b></summary>

`ai` `gpt` `agent` `flux` `sdxl` `midjourney` `dalle3` `translate` `transcribe`

</details>

<details>
<summary><b>🎮 গেম</b></summary>

`quiz` `islamicquiz` `ffquiz` `flaggame` `mathgame` `guessnumber` `ttt` `slot` `dice` `truthordare`

</details>

<details>
<summary><b>🎵 মিডিয়া</b></summary>

`sing` `song` `lyricsvideo` `spotify` `applemusic` `ytb` `autodl` `ttsearch`

</details>

<details>
<summary><b>🖼️ ছবি</b></summary>

`4k` `edit` `rbg` `unblur` `imagefilter` `sketch-art` `meme` `pinterest` `imgur`

</details>

<details>
<summary><b>💰 ইকোনমি ও র‍্যাঙ্ক</b></summary>

`balance` `bank` `daily` `bet` `trade` `give` `rank` `top` `topexp`

</details>

<details>
<summary><b>🛠️ টুল</b></summary>

`help` `uid` `tid` `ping` `uptime` `weather` `ss` `tinyurl` `tempmail`

</details>

সব কমান্ড দেখতে চ্যাটে `/help` লিখুন।

## <img src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f680/512.gif" width="30" alt=""> ইনস্টলেশন

**লাগবে:** Node.js 22.x, git, আর একটি সেকেন্ডারি Facebook অ্যাকাউন্ট।

```bash
git clone https://github.com/maybe-rm/RM-GOATBOT.git
cd RM-GOATBOT
npm install
node index.js
```

## ⚙️ কনফিগারেশন

1. `account.txt`-এ নিজের অ্যাকাউন্টের appState রাখুন।
2. `config.json` পূরণ করুন (না থাকলে তৈরি করুন):

| কী | কাজ |
|---|---|
| `prefix` | কমান্ডের শুরুতে যে চিহ্ন বসে |
| `nickNameBot` | বটের ডাকনাম |
| `adminBot` | অ্যাডমিনদের UID |
| `database` | `sqlite` বা `mongodb` |
| `dashBoard` | ড্যাশবোর্ডের সেটিং |
| `timeZone` | সময় অঞ্চল |

## <img src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f4c1/512.gif" width="30" alt=""> প্রজেক্টের গঠন

```
RM-GOATBOT/
├── bot/          # লগইন ও ইভেন্ট হ্যান্ডলার
├── scripts/
│   ├── cmds/     # সব কমান্ড
│   └── events/   # ওয়েলকাম, লিভ ইত্যাদি
├── dashboard/    # ওয়েব ড্যাশবোর্ড
├── database/     # ডেটা ব্যবস্থাপনা
├── languages/    # ভাষার ফাইল
├── func/         # সহায়ক ফাংশন
├── logger/       # লগ
├── Goat.js       # বটের মূল প্রক্রিয়া
└── index.js      # শুরু করার ফাইল
```

```mermaid
flowchart LR
  A[Messenger] <--> B[fca-rm]
  B --> C[Handler]
  C --> D[Commands ও Events]
  D --> E[(Database)]
```

## <img src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f6e1_fe0f/512.gif" width="30" alt=""> নিরাপত্তা

- `account.txt`, `config.json` ও token কখনো public রিপোতে রাখবেন না।
- `eval`, `shell`, `agent`, `file`-এর মতো কমান্ড শুধু বিশ্বস্ত অ্যাডমিনের জন্য রাখুন।
- এটি আনঅফিসিয়াল API ব্যবহার করে, তাই অ্যাকাউন্ট লক বা ব্যান হতে পারে।

## <img src="https://fonts.gstatic.com/s/e/notoemoji/latest/1f64f/512.gif" width="30" alt=""> ক্রেডিট ও লাইসেন্স

- তৈরি ও পরিচালনা: **Rahat Mahmud (RM)**, [@maybe-rm](https://github.com/maybe-rm)
- মূল কাঠামো: GoatBot V2 by NTKhang
- লাইসেন্স: MIT

<div align="center">

<img src="https://fonts.gstatic.com/s/e/notoemoji/latest/2764_fe0f/512.gif" width="42" alt="">

**ভালো লাগলে ⭐ দিতে ভুলবেন না!**

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:00C9FF,100:8E2DE2&height=120&section=footer" width="100%" alt="">

</div>
