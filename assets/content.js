/* =========================================================
   NỘI DUNG PORTFOLIO — chỉ cần sửa file này.
   - Chữ trong **hai dấu sao** được tô màu nhấn.
   - Dự án:
       youtube: link bản đầy đủ. Ảnh bìa tự lấy từ YouTube.
       film: phim phát ngay trong trang (media/films/<tên>/index.txt, tạo bằng tools/hls.sh).
       video:   (không bắt buộc) đoạn preview MP4 tự chạy, vd "media/bfg.mp4"
       poster:  (không bắt buộc) ảnh bìa riêng, vd "media/bfg.jpg"
       format:  "ngang" (16:9) hoặc "doc" (9:16)
   - Khách hàng: logo trắng nền trong suốt trong media/clients/
       h: chiều cao logo (px), logo dạng đứng nên để cao hơn.
   ========================================================= */
window.PORTFOLIO = {
  name: { first: "Đắc", last: "Nguyễn" },
  logo: "DAC.NGUYEN",
  city: "Hà Nội",
  services: ["Quay", "Dựng", "Chỉnh màu"],

  hero: {
    intro:
      "Videographer sinh sống tại Thủ đô Hà Nội với **hơn 7 năm** kinh nghiệm làm việc từ cá nhân đến doanh nghiệp. Tôi đã từng làm phim thương hiệu, phóng sự, sự kiện, thể thao, du lịch, phim cưới trong và ngoài nước.",
    cta: "Xem dự án",
    // Màn hình ngang (máy tính) dùng bản ngang, màn hình dọc (điện thoại) dùng bản dọc.
    video: { ngang: "media/hero-ngang.mp4", doc: "media/hero-doc.mp4" },
    poster: { ngang: "media/hero-ngang.jpg", doc: "media/hero-doc.jpg" },
    // Ảnh động dự phòng cho trình duyệt trong app (Zalo, Facebook…) không cho video phát trong trang.
    anim: { ngang: "media/hero-ngang.webp?v=3", doc: "media/hero-doc.webp?v=3" }
  },

  manifesto: "Máy quay ghi lại hình ảnh. Tôi giữ lại **cảm xúc.**",

  clients: [
    { name: "Ford", logo: "media/clients/ford.png", h: 34 },
    { name: "Toyota", logo: "media/clients/toyota.png", h: 42 },
    { name: "Porsche", logo: "media/clients/porsche.png", h: 62 },
    { name: "VinFast", logo: "media/clients/vinfast.png", h: 54 },
    { name: "Harley-Davidson", logo: "media/clients/harley-davidson.png", h: 54 },
    { name: "VTV", logo: "media/clients/vtv.png", h: 32 },
    { name: "Toshiba", logo: "media/clients/toshiba.png", h: 20 },
    { name: "FUJIFILM", logo: "media/clients/fujifilm.png", h: 19 },
    { name: "Swarovski", logo: "media/clients/swarovski.png", h: 50 },
    { name: "POP MART", logo: "media/clients/pop-mart.png", h: 28 },
    { name: "La Roche-Posay", logo: "media/clients/la-roche-posay.png", h: 34 },
    { name: "Biluxury", logo: "media/clients/biluxury.png", h: 46 },
    { name: "Wilson", logo: "media/clients/wilson.png", h: 30 },
    { name: "Monsoon Music Festival", logo: "media/clients/monsoon.png", h: 36 },
    { name: "BFGoodrich Tires", logo: "media/clients/bfgoodrich.png", h: 30 },
    { name: "Sơn Mài Đất Việt", logo: "media/clients/son-mai-dat-viet.png", h: 64 },
    { name: "NAVATAN", logo: "media/clients/navatan.png", h: 34 },
    { name: "Heritage Travel", logo: "media/clients/heritage.png", h: 64 },
    { name: "Liên Hà", logo: "media/clients/lienha.png", h: 46 },
    { name: "VNEA – Hiệp hội Thang máy Việt Nam", logo: "media/clients/vnea.png", h: 40 },
    { name: "GAMALIFT", logo: "media/clients/gamalift.png", h: 58 }
  ],

  work: {
    title: ["Mỗi khung hình là một câu chuyện.", "Đây là vài câu chuyện của tôi."],
    projects: [
      {
        type: "Sự kiện thể thao",
        title: "Nestlé MILO Cup – Hanoi Primary School Basketball",
        client: "Nestlé MILO",
        year: "",
        role: "",
        format: "ngang",
        youtube: "https://www.youtube.com/watch?v=EGz9zNDhjVE",
        film: "media/films/milo/index.txt",
        video: "", poster: "media/posters/EGz9zNDhjVE.jpg"
      },
      {
        type: "Phim hành trình",
        title: "BFG KO3 Cross Borders Thailand – Laos",
        client: "BFGoodrich Tires",
        year: "2026",
        role: "",
        format: "ngang",
        youtube: "https://www.youtube.com/watch?v=U1-qNXzuSzk",
        film: "media/films/bfg-ko3/index.txt",
        video: "", poster: "media/posters/U1-qNXzuSzk.jpg"
      },
      {
        type: "Phim thương hiệu",
        title: "Sơn Mài – The Art of Elevation",
        client: "Sơn Mài Đất Việt",
        year: "2026",
        role: "",
        format: "ngang",
        youtube: "https://www.youtube.com/watch?v=KX5zuOyXIPI",
        film: "media/films/son-mai/index.txt",
        video: "", poster: "media/posters/KX5zuOyXIPI.jpg"
      },
      {
        type: "Sự kiện",
        title: "NAVATAN Grand Opening",
        client: "NAVATAN",
        year: "2026",
        role: "",
        format: "ngang",
        youtube: "https://www.youtube.com/watch?v=kGTMS8Xo8ns",
        film: "media/films/navatan/index.txt",
        video: "", poster: "media/posters/kGTMS8Xo8ns.jpg"
      },
      {
        type: "Du lịch",
        title: "Heritage Cruise Hạ Long",
        client: "Heritage Signature",
        year: "2026",
        role: "",
        format: "ngang",
        youtube: "https://www.youtube.com/watch?v=fip8D96NKgA",
        film: "media/films/heritage/index.txt",
        video: "", poster: "media/posters/fip8D96NKgA.jpg"
      },
      {
        type: "Giới thiệu doanh nghiệp",
        title: "Factory Introduction",
        client: "Liên Hà PUDECOR",
        year: "2026",
        role: "",
        format: "ngang",
        youtube: "https://www.youtube.com/watch?v=BDdrnLCvU7w",
        film: "media/films/lien-ha/index.txt",
        video: "", poster: "media/posters/BDdrnLCvU7w.jpg"
      },
      {
        type: "TVC quảng cáo",
        title: "Biluxury × Ưng Hoàng Phúc – Polo Collection",
        client: "Biluxury",
        year: "2022",
        role: "",
        format: "ngang",
        youtube: "https://www.youtube.com/watch?v=NkjnLB64xfg",
        video: "", poster: "media/posters/NkjnLB64xfg.jpg"
      },
      {
        type: "Phim cưới",
        title: "Pre-Wedding Film – Behind the Scenes",
        client: "",
        year: "",
        role: "",
        format: "ngang",
        youtube: "https://www.youtube.com/watch?v=wIk6Tj5V2eA",
        film: "media/films/prewedding-bts/index.txt",
        video: "", poster: "media/posters/wIk6Tj5V2eA.jpg"
      },
      {
        type: "Phim cưới",
        title: "Baptiste & Emily – Private Wedding",
        client: "",
        year: "",
        role: "",
        format: "ngang",
        youtube: "https://www.youtube.com/watch?v=uSIk2ghW7PQ",
        film: "media/films/wedding/index.txt",
        video: "", poster: "media/posters/uSIk2ghW7PQ.jpg"
      },
      {
        type: "Hậu trường TVC",
        title: "Docilee – Behind the Scenes",
        client: "Docilee",
        year: "",
        role: "",
        format: "ngang",
        youtube: "https://www.youtube.com/watch?v=N8dfxnjHoHo",
        film: "media/films/docilee/index.txt",
        video: "", poster: "media/posters/N8dfxnjHoHo.jpg"
      },
      {
        type: "Phim hành trình",
        title: "Ford Territory – Cross Borders Vietnam – Laos",
        client: "Ford Territory × Hoàng Nam Challenge Me",
        year: "",
        role: "",
        format: "ngang",
        youtube: "https://www.youtube.com/watch?v=xKwYcLJSOJs",
        film: "media/films/ford-vn-lao/index.txt",
        video: "", poster: "media/posters/xKwYcLJSOJs.jpg"
      },
      {
        type: "Phim hành trình",
        title: "Ford Territory – Road to Bình Liêu",
        client: "Ford Territory × Hoàng Nam Challenge Me",
        year: "",
        role: "",
        format: "ngang",
        youtube: "https://www.youtube.com/watch?v=t7rk5z6HuEM",
        film: "media/films/ford-binh-lieu/index.txt",
        video: "", poster: "media/posters/t7rk5z6HuEM.jpg"
      },
      {
        type: "Sự kiện",
        title: "vivo Event Highlights",
        client: "vivo",
        year: "",
        role: "",
        format: "ngang",
        youtube: "https://www.youtube.com/watch?v=KuM7tZ34Leo",
        film: "media/films/vivo/index.txt",
        video: "", poster: "media/posters/KuM7tZ34Leo.jpg"
      }
    ]
  },

  about: {
    title: ["Về", "tôi"],
    // Ảnh cuộn (dọc 4:5). Tự chuyển ảnh sau mỗi vài giây.
    photos: [
      "media/about/01.jpg",
      "media/about/02.jpg",
      "media/about/03.jpg",
      "media/about/04.jpg",
      "media/about/05.jpg",
      "media/about/06.jpg",
      "media/about/07.jpg",
      "media/about/08.jpg",
      "media/about/09.jpg",
      "media/about/10.jpg",
      "media/about/11.jpg",
      "media/about/12.jpg",
      "media/about/13.jpg",
      "media/about/14.jpg",
      "media/about/15.jpg",
      "media/about/16.jpg"
    ],
    text:
      "Tôi là **Đắc Nguyễn**, 28 tuổi, tốt nghiệp cử nhân khoa Công nghệ dựng phim – **Trường Đại học Sân khấu - Điện ảnh Hà Nội**.",
    stats: [
      { value: "7+", label: "năm kinh nghiệm" },
      { value: "1000+", label: "video đã làm" },
      { value: "100+", label: "khách hàng" }
    ],
    services: ["Quay phim", "Dựng phim", "Chỉnh màu"]
  },

  contact: {
    title: ["Quay cùng", "nhau nhé?"],
    email: "darknguyen.skda@gmail.com",
    phone: "0919 623 455",
    phoneNote: "Gọi / Zalo",
    zalo: "https://zalo.me/0919623455",
    socials: [
      { label: "Instagram", handle: "@dacnguyen1011", url: "https://www.instagram.com/dacnguyen1011/" },
      { label: "TikTok", handle: "Đắc Nguyễn", url: "https://www.tiktok.com/@dacnguyen.picklebal" },
      { label: "Facebook", handle: "Nguyen Dac", url: "https://www.facebook.com/nguyen.dac.1112" }
    ]
  }
};
