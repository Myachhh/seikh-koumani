window.STORY_DATA = {
  "title": "TOPkAPI – MEKKE",
  "subtitle": "T4 Uzatma Protokolü",
  "nodes": {
    "s1_intro": {
      "chapter": "BÖLÜM I — SOĞUK GECE",
      "location": "İstanbul • Makam Aracı • 02:14",
      "speaker": "Şeyh Abdoullah Koumani",
      "role": "Yatırımcı",
      "closed": "car_closed",
      "open": "car_open",
      "voice": "assets/audio/s1_intro.mp3",
      "text": "Yağmur camlara vurdukça şehir daha pahalı görünür. Yanımdaki rulo hâlindeki paftada tek bir hayal var: T4 Tramvay Hattı. Topkapı’dan başlayıp... Mekke’ye kadar.",
      "next": "s1_phone"
    },
    "s1_phone": {
      "chapter": "BÖLÜM I — SOĞUK GECE",
      "location": "İstanbul • Makam Aracı • 02:15",
      "speaker": "Şeyh Abdoullah Koumani",
      "role": "Yatırımcı",
      "closed": "car_closed",
      "open": "car_open",
      "voice": "assets/audio/s1_phone.mp3",
      "text": "Belediye kanadı imzaya yakın. Ama hattın geçeceği üç kritik halısaha hâlâ elimizde değil. Telefonum sessizce titriyor. Bu saatte kimse boş yere aramaz.",
      "choices": [
        {
          "label": "Doğrudan Mustafa Mıstık’ın gece halısahasına geç",
          "hint": "Güven +1",
          "target": "s2_pitch",
          "effects": {
            "trust": 1
          }
        },
        {
          "label": "Önce belediyedeki bağlantını arayıp nabız yokla",
          "hint": "Kontrol +1",
          "target": "s1_ibb",
          "effects": {
            "control": 1
          }
        }
      ]
    },
    "s1_ibb": {
      "chapter": "BÖLÜM I — SOĞUK GECE",
      "location": "İstanbul • Makam Aracı • 02:18",
      "speaker": "Şeyh Abdoullah Koumani",
      "role": "Yatırımcı",
      "closed": "car_closed",
      "open": "car_open",
      "voice": "assets/audio/s1_ibb.mp3",
      "text": "Hattın diğer ucundaki ses tedirgin. ‘Parselleri kapatmadan imza töreni zor Şeyh’ diyor. Demek ki masa sadece Topkapı’da değil... yerin altında da kurulmuş.",
      "next": "s2_pitch"
    },
    "s2_pitch": {
      "chapter": "BÖLÜM II — GECE HALISAHASI",
      "location": "Çevreyolu Kenarı • Kapalı Halısaha • 02:41",
      "speaker": "Anlatıcı",
      "role": "",
      "closed": "pitch",
      "open": "pitch",
      "voice": "assets/audio/s2_pitch.mp3",
      "text": "Projektörler sisin içinde soğuk yeşil bir ışık kusuyor. Çimler ıslak, saha bomboş. Ama cam ofisin sıcak ışığı hâlâ yanıyor. Şehirde gayrimenkul öğretmeni olarak bilinen Mustafa Mıstık, gecenin bu saatinde asıl dersini anlatmaya hazır.",
      "next": "s3_mustafa1"
    },
    "s3_mustafa1": {
      "chapter": "BÖLÜM II — GECE HALISAHASI",
      "location": "Halısaha Cam Ofis • 02:46",
      "speaker": "Mustafa Mıstık",
      "role": "Gayrimenkul Öğretmeni",
      "closed": "mustafa_closed",
      "open": "mustafa_open",
      "voice": "assets/audio/s3_mustafa1.mp3",
      "text": "Hoş geldiniz Şeyh. Çay isterseniz soğuk, hesap isterseniz sıcak. Üç sahanın ikisi tamam. Üçüncüsü... bir süredir el değiştirmiyor.",
      "next": "s3_koumani1"
    },
    "s3_koumani1": {
      "chapter": "BÖLÜM II — GECE HALISAHASI",
      "location": "Halısaha Cam Ofis • 02:47",
      "speaker": "Şeyh Abdoullah Koumani",
      "role": "Yatırımcı",
      "closed": "koumani_closed",
      "open": "koumani_open",
      "voice": "assets/audio/s3_koumani1.mp3",
      "text": "Fiyat meselesi değilse ne meselesi hocam? Topkapı’dan Mekke’ye ray döşerken bir sentetik çim parselinin bize dur demesi... fazlasıyla amatörce olur.",
      "next": "s3_mustafa2"
    },
    "s3_mustafa2": {
      "chapter": "BÖLÜM III — BRÜKSEL’DEN GELEN İSİM",
      "location": "Halısaha Cam Ofis • 02:49",
      "speaker": "Mustafa Mıstık",
      "role": "Gayrimenkul Öğretmeni",
      "closed": "mustafa_closed",
      "open": "mustafa_open",
      "voice": "assets/audio/s3_mustafa2.mp3",
      "text": "Amatör değil. Az önce masaya +32 alan kodlu bir mesaj düştü. Belçika’dan. Onu tanıyorum Şeyh. Yıllar önce sınıfımda oturan en zeki... ve en tehlikeli öğrencimdi.",
      "next": "s3_mustafa3"
    },
    "s3_mustafa3": {
      "chapter": "BÖLÜM III — BRÜKSEL’DEN GELEN İSİM",
      "location": "Halısaha Cam Ofis • 02:51",
      "speaker": "Mustafa Mıstık",
      "role": "Gayrimenkul Öğretmeni",
      "closed": "mustafa_closed",
      "open": "mustafa_open",
      "voice": "assets/audio/s3_mustafa3.mp3",
      "text": "Artık kendi örgütünü kurmuş. Saksocular Derneği’nin başı diyorlar. Piyasada tek bir lakabı var: Saksonun Kralı. Saksocu Bartuğ.",
      "next": "s4_koumani_react"
    },
    "s4_koumani_react": {
      "chapter": "BÖLÜM IV — DÖNÜM NOKTASI",
      "location": "Halısaha Cam Ofis • 02:54",
      "speaker": "Şeyh Abdoullah Koumani",
      "role": "Yatırımcı",
      "closed": "koumani_closed",
      "open": "koumani_open",
      "voice": "assets/audio/s4_koumani_react.mp3",
      "text": "Demek öğrenciniz hocasından rol çalmaya karar verdi. Dışarıda yağmur hızlanıyor. İlk hamleyi şimdi yapacağız.",
      "choices": [
        {
          "label": "Sert oyna: Parseli bu gece nakitle kapat, Bartuğ’u dışarıda bırak",
          "hint": "Demir Hat Yolu",
          "target": "s5_hard",
          "effects": {
            "force": 2
          }
        },
        {
          "label": "Pazarlık et: Brüksel’e aracı gönder, hattın bir payını teklif et",
          "hint": "Gece Pazarlığı Yolu",
          "target": "s5_deal",
          "effects": {
            "diplomacy": 2
          }
        },
        {
          "label": "Mıstık’a şüpheyle bak: Tüm yetkiyi kendi imzanda topla",
          "hint": "Yalnız Şeyh Yolu",
          "target": "s5_alone",
          "effects": {
            "trust": -2,
            "control": 1
          }
        }
      ]
    },
    "s5_hard": {
      "chapter": "FİNAL — SON 1: DEMİR HAT",
      "location": "İstanbul • Boğaz Manzaralı Teras • 04:30",
      "speaker": "Anlatıcı",
      "role": "",
      "closed": "balcony",
      "open": "balcony",
      "voice": "assets/audio/s5_hard.mp3",
      "text": "Sabaha karşı üçüncü halısahanın da tapusu kasaya girdi. T4 Topkapı–Mekke protokolü için ilk imza atıldı. Ama yağmurun ötesinde, Brüksel’deki sessizlik uzun sürmeyecek. Saksocu Bartuğ bu geceyi not etti.",
      "ending": {
        "code": "SON 1 / 3",
        "title": "DEMİR HAT",
        "desc": "Parseller nakitle kapandı, raylar kâğıt üzerinde uzadı. Şehir kazandı ama gölge savaş daha yeni başlıyor."
      }
    },
    "s5_deal": {
      "chapter": "FİNAL — SON 2: GECE PAZARLIĞI",
      "location": "İstanbul • Boğaz Manzaralı Teras • 04:42",
      "speaker": "Anlatıcı",
      "role": "",
      "closed": "balcony",
      "open": "balcony",
      "voice": "assets/audio/s5_deal.mp3",
      "text": "Brüksel’e giden kısa mesajda rakam yoktu, sadece iki kelime vardı: ‘Ortak hat.’ Sabaha doğru +32’den tek bir nokta yanıtı geldi. Geçici ateşkes. Lüksün en soğuk yanı, kimin elini sıktığını asla görememektir.",
      "ending": {
        "code": "SON 2 / 3",
        "title": "GECE PAZARLIĞI",
        "desc": "Koumani ve Bartuğ görünmeyen bir masada geçici ateşkes yaptı. Mustafa Mıstık sessizce gülümsedi."
      }
    },
    "s5_alone": {
      "chapter": "FİNAL — SON 3: YALNIZ ŞEYH",
      "location": "İstanbul • Boğaz Manzaralı Teras • 05:05",
      "speaker": "Anlatıcı",
      "role": "",
      "closed": "balcony",
      "open": "balcony",
      "voice": "assets/audio/s5_alone.mp3",
      "text": "Mıstık defterini yavaşça kapatıp kalktı. ‘Öğrencim de önce güvendiği adamları sildi Şeyh’ dedi ve yağmura karıştı. Şimdi İstanbul ayaklarının altında, servetin sınırsız... ama terastaki diğer sandalye boş.",
      "ending": {
        "code": "SON 3 / 3",
        "title": "YALNIZ ŞEYH",
        "desc": "Kontrol tamamen Koumani’de kaldı, ortaklık bozuldu. Gecenin soğuğu artık sadece camın dışında değil."
      }
    }
  }
};
