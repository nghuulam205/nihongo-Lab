(() => {
  const B1_LESSONS = [
    ["わたし", "私", "Tôi"],
    ["がくせい", "学生", "Sinh viên"],
    ["これ", "これ", "Cái này"],
    ["ここ", "ここ", "Chỗ này"],
    ["いきます", "行きます", "Đi"],
    ["たべます", "食べます", "Ăn"],
    ["みます", "見ます", "Xem, nhìn"],
    ["あたらしい", "新しい", "Mới"],
    ["すき", "好き", "Thích"],
    ["あります", "あります", "Có (đồ vật)"],
    ["ひとつ", "一つ", "1 cái"],
    ["じかん", "時間", "Thời gian"],
    ["ほしい", "欲しい", "Muốn"],
    ["まちます", "待ちます", "Đợi, chờ"],
    ["つくります", "作ります", "Làm, chế tạo"],
    ["あびます", "浴びます", "Tắm (vòi sen)"],
    ["あらいます", "洗います", "Rửa"],
    ["うんてんします", "運転します", "Lái xe"],
    ["おもいます", "思います", "Nghĩ"],
    ["いらない", "要らない", "Không cần"],
    ["たぶん", "多分", "Có lẽ"],
    ["すみます", "住みます", "Sống, cư trú"],
    ["へや", "部屋", "Phòng"],
    ["てつだいます", "手伝います", "Giúp đỡ"],
    ["おんがく", "音楽", "Âm nhạc"]
  ];

  const B2_LESSONS = [
    ["おきます", "起きます", "Đặt, để"],
    ["とどきます", "届きます", "Được gửi tới"],
    ["まにあいます", "間に合います", "Kịp giờ"],
    ["こわします", "壊します", "Làm hỏng"],
    ["よごれます", "汚れます", "Bị bẩn"],
    ["つづけます", "続けます", "Tiếp tục"],
    ["みつかります", "見つかります", "Được tìm thấy"],
    ["かんがえます", "考えます", "Suy nghĩ"],
    ["きこえます", "聞こえます", "Nghe thấy"],
    ["みえます", "見えます", "Nhìn thấy"],
    ["こしょう", "故障", "Hỏng hóc, sự cố"],
    ["ぬれます", "濡れます", "Bị ướt"],
    ["あつまります", "集まります", "Tập trung"],
    ["たすかります", "助かります", "Được giúp đỡ"],
    ["しんぱいします", "心配します", "Lo lắng"],
    ["もってきます", "持って行きます", "Mang đi"],
    ["そうだんします", "相談します", "Bàn bạc, trao đổi"],
    ["かくにんします", "確認します", "Xác nhận, kiểm tra"],
    ["おまたせしました", "お待たせしました", "Xin lỗi để chờ lâu"],
    ["きがつきます", "気が付きます", "Nhận ra"],
    ["あやまります", "謝ります", "Xin lỗi"],
    ["いわいます", "祝います", "Chúc mừng"],
    ["なおります", "治ります", "Khỏi bệnh"],
    ["おくれます", "遅れます", "Trễ, muộn"],
    ["まもります", "守ります", "Bảo vệ, tuân thủ"]
  ];

  const data = [];

  B1_LESSONS.forEach(([kana, kanji, vi], idx) => {
    const lessonNum = idx + 1;
    data.push({
      id: `b1_l${lessonNum}`,
      jp: kana,
      kana,
      kanji,
      vi,
      book: "b1",
      lessonNum,
      lesson: `Bài ${lessonNum}`,
      cat: lessonNum >= 18 ? "n4" : "n5"
    });
  });

  B2_LESSONS.forEach(([kana, kanji, vi], idx) => {
    const lessonNum = idx + 26;
    data.push({
      id: `b2_l${lessonNum}`,
      jp: kana,
      kana,
      kanji,
      vi,
      book: "b2",
      lessonNum,
      lesson: `Bài ${lessonNum}`,
      cat: "n4"
    });
  });

  data.push(
    { id: "au_1", jp: "えんじんおいる", kana: "えんじんおいる", kanji: "エンジンオイル", vi: "Dầu động cơ", book: "b2", lessonNum: 41, lesson: "Bài 41 · Ô tô", cat: "auto" },
    { id: "au_2", jp: "ぶれーきぱっど", kana: "ぶれーきぱっど", kanji: "ブレーキパッド", vi: "Má phanh", book: "b2", lessonNum: 41, lesson: "Bài 41 · Ô tô", cat: "auto" },
    { id: "au_3", jp: "せいびし", kana: "せいびし", kanji: "整備士", vi: "Kỹ thuật viên sửa chữa", book: "b2", lessonNum: 48, lesson: "Bài 48 · Ô tô", cat: "auto" },
    { id: "au_4", jp: "てんけんします", kana: "てんけんします", kanji: "点検します", vi: "Kiểm tra định kỳ", book: "b1", lessonNum: 14, lesson: "Bài 14 · Ô tô", cat: "auto" }
  );

  window.VOCAB_DATA = data;
})();
