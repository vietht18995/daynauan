/**
 * Hướng dẫn nấu ăn cầm tay chỉ việc siêu chi tiết — Nhóm 3: Món Âu - Mỹ & 9 Món Lẩu các loại (15 món).
 */
export const GUIDES_WESTERN_HOTPOT = {
  mi_y_bo_bam: {
    prepChecklist: [
      'Rau củ nền Soffritto kiểu Ý: Hành tây (100g) và cà rốt (60g) băm hạt lựu thật nhỏ (cỡ 3mm) để khi hầm tan ngọt vào sốt. Tỏi (20g) băm mịn.',
      'Cà chua tươi (150g): Khứa đáy, chần sôi 30 giây lột vỏ bỏ hạt rồi băm nhỏ để tăng vị tươi cho sốt cà chua đóng hộp (200g).',
      'Thịt bò bằm (220g): Để nhiệt độ phòng 10 phút, rắc nhẹ 1/3 thìa cà phê muối tiêu.'
    ],
    steps: [
      {
        phase: 'Xào nền & bò bằm',
        title: 'Xào thơm hành tây cà rốt và áp chảo bò bằm xém thơm',
        heat: 'Lửa vừa → Lửa lớn',
        durationMin: 8,
        actions: [
          'Đun nóng chảo sâu lòng với 25ml dầu ô liu và 15g bơ lạt, xào hành tây và cà rốt băm nhỏ trong 4 phút với nhúm muối cho mềm ngọt rồi thêm tỏi phi thơm 30 giây.',
          'Tăng lên lửa lớn, cho thịt bò bằm vào dàn đều, chờ 1 phút cho mặt đáy bò hơi xém thơm rồi mới đảo tơi thêm 3 phút đến khi thịt săn hoàn toàn không còn màu hồng.'
        ],
        visualCue: 'Thịt bò tơi thơm xém nhẹ, hòa quyện rau củ mềm ngọt thơm mùi bơ.',
        caution: 'Đảo bò ở lửa lớn để thịt xém thơm chứ không bị luộc trong nước thịt tiết ra.'
      },
      {
        phase: 'Hầm sốt Bolognese',
        title: 'Hầm nhỏ lửa sốt cà chua Ý sánh đậm thơm thảo mộc',
        heat: 'Lửa nhỏ liu riu',
        durationMin: 18,
        actions: [
          'Đổ 200g sốt cà chua Ý (Passata/Paste), 150g cà chua tươi băm, 100ml nước nóng, 8g đường (cân bằng vị chua cà chua), 1/2 thìa cà phê muối, tiêu xay và lá Basil/Rosemary cắt nhỏ.',
          'Đậy hé nắp hầm lửa nhỏ liu riu 15–18 phút, thỉnh thoảng khuấy nhẹ đến khi sốt sánh đặc bóng đỏ và thịt bò mềm thấm.'
        ],
        visualCue: 'Sốt sánh mịn màu đỏ đậm, dậy mùi thảo mộc Ý và không bị tách nước lỏng.',
        caution: 'Nếm lại sốt trước khi trộn mì: sốt nên đậm vị hơn một chút để ôm sợi mì vừa vặn.'
      },
      {
        phase: 'Luộc mì Al Dente',
        title: 'Luộc mì Spaghetti chuẩn dai và giữ lại nước luộc mì',
        heat: 'Lửa lớn',
        durationMin: 9,
        actions: [
          'Đun sôi 2 lít nước cùng 1 thìa canh muối (nước luộc mì phải mặn nhẹ như nước canh).',
          'Thả 220g mì Spaghetti vào luộc đúng thời gian in trên bao bì trừ đi 1 phút (thường 8 phút) để sợi mì đạt độ dai chuẩn Al Dente.',
          'Trước khi vớt mì, múc giữ lại 1/2 bát con (~80ml) nước luộc mì có tinh bột.'
        ],
        visualCue: 'Cắn sợi mì thấy chín mềm nhưng lõi vẫn còn độ đàn hồi dai nhẹ, không nhũn bở.',
        caution: 'Không xả mì qua nước lạnh hay trộn dầu ăn sau khi vớt vì sẽ làm trôi lớp tinh bột giúp sốt bám chặt vào sợi mì.'
      },
      {
        phase: 'Trộn mì & rắc phô mai',
        title: 'Đảo mì với sốt và nước luộc mì cho sợi bóng mượt',
        heat: 'Lửa nhỏ',
        durationMin: 2,
        actions: [
          'Gắp trực tiếp mì nóng sang chảo sốt bò bằm, rưới thêm 3–4 thìa nước luộc mì rồi đảo đều tay 1 phút trên lửa nhỏ cho sốt bám quyện từng sợi mì.',
          'Cuộn mì ra đĩa sâu lòng, múc thêm sốt thịt lên đỉnh, rắc phô mai Parmesan bào và trang trí lá Basil tươi.'
        ],
        visualCue: 'Từng sợi mì phủ đều sốt đỏ óng, thơm nức phô mai Parmesan.',
        caution: 'Thưởng thức ngay khi nóng để sợi mì không hút cạn sốt gây khô.'
      }
    ],
    servingGuide: 'Rắc thêm tiêu đen xay thô và phô mai Parmesan tùy thích; rất hợp ăn kèm bánh mì bơ tỏi nướng giòn.'
  },

  mi_y_carbonara: {
    prepChecklist: [
      'Trứng gà (3 quả): Tách lấy 2 lòng đỏ + 1 quả nguyên vào tô lớn (dùng nhiều lòng đỏ giúp sốt vàng óng mượt như nhung).',
      'Thịt ba chỉ xông khói Bacon (140g): Cắt thanh nhỏ dày 0,5cm dài 2cm. Tỏi (15g) đập dập nguyên tép.',
      'Phô mai Parmesan (50g): Bào thật mịn để dễ tan tạo nhũ tương kem.'
    ],
    steps: [
      {
        phase: 'Đánh sốt trứng phô mai',
        title: 'Trộn nhũ tương trứng, Parmesan, kem tươi và tiêu đen xay thô',
        heat: 'Không dùng lửa',
        durationMin: 3,
        actions: [
          'Cho vào tô trứng 40g phô mai Parmesan bào mịn (giữ 10g rắc cuối), 60ml kem tươi và 1 thìa cà phê tiêu đen xay thô.',
          'Dùng phới lồng hoặc nĩa đánh thật đều đến khi thành hỗn hợp sệt mịn vàng óng.'
        ],
        visualCue: 'Hỗn hợp sốt mịn đặc vừa, lấm tấm hạt tiêu đen thơm nồng.',
        caution: 'Không thêm muối vào tô sốt vì ba chỉ xông khói và phô mai Parmesan đã có vị mặn sẵn.'
      },
      {
        phase: 'Áp chảo Bacon giòn thơm',
        title: 'Áp chảo bacon lửa vừa tiết mỡ thơm cùng tỏi đập dập',
        heat: 'Lửa vừa',
        durationMin: 5,
        actions: [
          'Cho bacon và 15ml dầu ô liu cùng tép tỏi đập dập vào chảo từ lúc chảo còn nguội, bật lửa vừa đảo đều 4–5 phút đến khi bacon vàng giòn cạnh và tiết lớp mỡ thơm.',
          'Gắp bỏ tép tỏi ra ngoài rồi tắt bếp tạm.'
        ],
        visualCue: 'Miếng bacon vàng nâu giòn rụm, chảo còn lớp mỡ thơm vàng trong.',
        caution: 'Chiên từ chảo nguội giúp mỡ bacon chảy ra từ từ, miếng thịt giòn đều không bị cháy.'
      },
      {
        phase: 'Luộc mì & trộn sốt ngoài bếp',
        title: 'Trộn sốt trứng ngoài lửa để tạo kem mượt mịn không vón cục',
        heat: 'Lửa lớn → Tắt bếp hoàn toàn',
        durationMin: 10,
        actions: [
          'Luộc 220g mì Spaghetti trong nước sôi pha muối đúng 8–9 phút cho chín dai. Múc giữ lại 100ml nước luộc mì nóng.',
          'Gắp mì trực tiếp vào chảo bacon (BẾP ĐANG TẮT HOÀN TOÀN), đổ 4 thìa nước luộc mì đảo đều 15 giây để hạ bớt nhiệt chảo xuống khoảng 70°C.',
          'Đổ toàn bộ tô sốt trứng phô mai vào chảo mì, lập tức đảo nhanh và liên tục trong 45 giây (châm thêm từng thìa nước luộc mì nếu thấy quá đặc) đến khi sốt chuyển thành lớp kem sánh bóng ôm chặt từng sợi mì.',
          'Bày ngay ra đĩa ấm, rắc nốt 10g Parmesan và tiêu đen xay thô.'
        ],
        visualCue: 'Lớp sốt vàng kem bóng mịn bám mượt quanh sợi mì, tuyệt đối không có lợn cợn trứng chín.',
        caution: 'Tuyệt đối KHÔNG bật lửa khi đổ sốt trứng vào chảo kẻo trứng chín vón cục thành trứng bác.'
      }
    ],
    servingGuide: 'Ăn nóng lập tức ngay khi vừa ra đĩa vì sốt kem trứng phô mai sẽ đặc lại nhanh khi nguội.'
  },

  bit_tet_bo_ap_chao: {
    prepChecklist: [
      'Thăn bò (350g, dày 2–2,5cm): Lấy ra khỏi tủ lạnh để nghỉ ở nhiệt độ phòng 20 phút cho hết lạnh lõi. Dùng giấy bếp thấm THẬT KHÔ cả hai mặt miếng thịt (bề mặt khô mới tạo được lớp vỏ nâu cháy cạnh chuẩn).',
      'Khoai tây (200g): Cắt múi cau, luộc sơ 5 phút với chút muối rồi vớt để ráo.',
      'Tỏi (25g) đập dập để nguyên vỏ (giúp tỏi không cháy đắng); chuẩn bị nhánh hương thảo Rosemary tươi và 40g bơ lạt.'
    ],
    steps: [
      {
        phase: 'Ướp bò đúng chuẩn Âu',
        title: 'Rắc muối tiêu sát giờ áp chảo để thịt không bị chảy nước',
        heat: 'Không dùng lửa',
        durationMin: 2,
        actions: [
          'Ngay trước lúc đặt lên chảo (không ướp sớm hơn 5 phút), thoa 1 lớp cực mỏng dầu ô liu lên 2 mặt miếng bò.',
          'Rắc đều muối hạt và tiêu đen xay thô lên cả hai mặt và các cạnh viền miếng thịt, vỗ nhẹ cho gia vị bám chắc.'
        ],
        visualCue: 'Bề mặt thịt khô ráo, bám đều hạt muối tiêu.',
        caution: 'Ướp muối quá lâu trước khi áp chảo sẽ làm muối hút nước ra bề mặt khiến bò bị hấp thay vì cháy cạnh.'
      },
      {
        phase: 'Áp chảo & rưới bơ tỏi',
        title: 'Áp chảo lửa lớn tạo lớp vỏ nâu giòn và kỹ thuật rưới bơ (Basting)',
        heat: 'Lửa lớn → Lửa vừa',
        durationMin: 6,
        actions: [
          'Làm nóng chảo gang hoặc chảo inox đáy dày với 20ml dầu ô liu đến khi thấy hơi khói nhẹ bốc lên. Đặt miếng bò vào (đặt nghiêng ra xa người để tránh bắn dầu), giữ yên không xê dịch trong 2 phút (với miếng dày 2cm chín vừa Medium).',
          'Lật mặt thịt áp chảo thêm 1,5–2 phút (có thể dựng đứng áp nhanh viền mỡ 20 giây).',
          'Hạ xuống lửa vừa nhỏ, thả 40g bơ lạt, tỏi đập dập và nhánh hương thảo vào chảo. Khi bơ tan sủi bọt thơm, nghiêng chảo dùng thìa lớn múc bơ tỏi nóng rưới liên tục lên mặt thịt trong 45–60 giây.'
        ],
        visualCue: 'Mặt ngoài miếng bò có lớp vỏ nâu cánh gián cháy cạnh giòn thơm (phản ứng Maillard), ấn nhẹ có độ đàn hồi mềm.',
        caution: 'Thích chín kỹ (Well-done) thì áp chảo mỗi mặt 3–3,5 phút ở lửa vừa; không dùng nĩa đâm xuyên thịt làm chảy nước ngọt.'
      },
      {
        phase: 'Nghỉ thịt & áp chảo khoai',
        title: 'Để thịt nghỉ 5 phút giữ nước ngọt và chiên khoai bằng bơ tỏi',
        heat: 'Lửa vừa',
        durationMin: 6,
        actions: [
          'Gắp miếng bò ra thớt gỗ, rưới 2 thìa bơ tỏi lên mặt và ĐỂ THỊT NGHỈ YÊN 5 PHÚT (giúp nước thịt phân bố đều lại bên trong thớ thịt, khi cắt không bị chảy máu đỏ ra đĩa).',
          'Trong lúc chờ thịt nghỉ, cho khoai tây đã luộc sơ vào chính chảo bơ tỏi đảo lửa vừa 4–5 phút cho vàng giòn thơm lừng.',
          'Dùng dao thật sắc thái miếng bò xéo lát dày 1cm ngang thớ, xếp cùng khoai tây và rưới chút bơ tỏi còn lại.'
        ],
        visualCue: 'Lát cắt bò lõi hồng mọng nước, mềm tan không dai, ăn kèm khoai tây bơ tỏi vàng ruộm.',
        caution: 'Bước để thịt nghỉ 5 phút là bí quyết bắt buộc của mọi đầu bếp làm steak.'
      }
    ],
    servingGuide: 'Thưởng thức nóng cùng khoai tây áp chảo, salad xanh và sốt tiêu đen hoặc chấm muối tiêu chanh.'
  },

  sup_bi_do_kem_tuoi: {
    prepChecklist: [
      'Bí đỏ (400g): Gọt sạch vỏ cứng, bỏ ruột hạt rồi cắt lát mỏng khoảng 0,5cm (cắt mỏng giúp bí chín nhanh và mịn hơn).',
      'Khoai tây (80g): Gọt vỏ cắt lát mỏng (tinh bột khoai tây tạo độ sánh tự nhiên mịn màng).',
      'Hành tây (80g) thái lát mỏng; tỏi (15g) đập dập; bánh mì (1 ổ) cắt khối vuông nhỏ 1,5cm để nướng làm bánh mì giòn (Croutons).'
    ],
    steps: [
      {
        phase: 'Xào bơ thơm ngọt',
        title: 'Xào mềm hành tây, tỏi và bí đỏ với bơ lạt dậy hương kiểu Pháp',
        heat: 'Lửa vừa nhỏ',
        durationMin: 6,
        actions: [
          'Đun chảy 25g bơ lạt trong nồi ở lửa vừa nhỏ, cho hành tây và tỏi vào đảo mềm trong 3 phút đến khi hành trong thơm (không để cháy nâu).',
          'Cho bí đỏ và khoai tây vào đảo đều thêm 3 phút cùng 1/2 thìa cà phê muối cho thấm bơ thơm ngậy.'
        ],
        visualCue: 'Bí đỏ và hành tây bóng bơ, tỏa mùi thơm ngọt dịu rất hấp dẫn.',
        caution: 'Giữ lửa nhỏ vừa để bơ không bị cháy khét làm sẫm màu vàng đẹp của súp.'
      },
      {
        phase: 'Hầm mềm & xay mịn',
        title: 'Hầm chín nhừ bí đỏ và xay nhuyễn mịn như kem',
        heat: 'Lửa vừa',
        durationMin: 16,
        actions: [
          'Đổ 500ml nước nóng (hoặc nước hầm gà càng ngọt) sao cho vừa xâm xấp mặt bí, đậy nắp hầm lửa vừa 13–15 phút đến khi dùng thìa nghiền nhẹ miếng bí tan nát ngay.',
          'Tắt bếp, dùng máy xay cầm tay xay trực tiếp trong nồi (hoặc đợi nguội bớt cho vào máy xay sinh tố) xay thật nhuyễn mịn trong 1 phút, có thể lọc qua rây nếu muốn súp mịn mượt như nhà hàng.'
        ],
        visualCue: 'Hỗn hợp súp vàng cam rực rỡ, mịn mượt hoàn toàn không còn lợn cợn xơ bí.',
        caution: 'Nếu dùng máy xay sinh tố với súp nóng, luôn mở lỗ thông hơi trên nắp và phủ khăn lên để tránh áp suất hơi bật nắp.'
      },
      {
        phase: 'Nướng bánh mì & hoàn thiện kem tươi',
        title: 'Khuấy kem tươi béo mịn và rắc bánh mì nướng giòn',
        heat: 'Lửa nhỏ',
        durationMin: 4,
        actions: [
          'Đảo nhanh bánh mì cắt hạt lựu với chút bơ tỏi trên chảo (hoặc nồi chiên không dầu 180°C trong 3 phút) đến khi vàng giòn rụm.',
          'Đặt nồi súp lên bếp lửa nhỏ, rót 65ml kem tươi (giữ 15ml để trang trí) khuấy đều cho súp vừa ấm nóng lăn tăn, nêm lại muối và tiêu xay vừa miệng rồi tắt bếp.',
          'Múc súp ra bát sâu lòng, rưới 1 vòng kem tươi trắng lên mặt và thả bánh mì nướng giòn vào giữa.'
        ],
        visualCue: 'Bát súp vàng ươm bóng mượt, nổi bật vòng kem trắng và bánh mì nướng giòn thơm.',
        caution: 'Không đun sôi mạnh sau khi đã cho kem tươi để tránh kem bị tách béo.'
      }
    ],
    servingGuide: 'Thưởng thức nóng như món khai vị kiểu Âu hoặc bữa tối thanh nhẹ bổ dưỡng.'
  },

  ga_nuong_mat_ong_thao_moc: {
    prepChecklist: [
      'Thịt gà (500g, đùi hoặc góc tư): Rửa muối chanh, thấm thật khô, dùng nĩa xăm nhẹ phần thịt dày cho dễ thấm.',
      'Khoai tây (200g) và cà rốt (120g): Gọt vỏ cắt múi cau vừa ăn cỡ 3cm.',
      'Tỏi (25g) và lá hương thảo Rosemary (15g) băm nhỏ; đun chảy 25g bơ lạt.'
    ],
    steps: [
      {
        phase: 'Ướp gà & rau củ',
        title: 'Trộn sốt bơ mật ong thảo mộc và ướp riêng gà với rau củ',
        heat: 'Không dùng lửa',
        durationMin: 25,
        actions: [
          'Trộn đều sốt gồm: 25g bơ chảy, 25ml mật ong, tỏi băm, lá hương thảo băm, nước cốt 1/2 quả chanh, 1 thìa cà phê muối và 1/2 thìa cà phê tiêu đen.',
          'Xoa 2/3 lượng sốt đều khắp miếng gà (luồn chút bơ thảo mộc xuống dưới lớp da gà sẽ cực thơm) và ướp 20 phút.',
          'Trộn khoai tây và cà rốt với 20ml dầu ô liu, chút muối tiêu và phần sốt thảo mộc còn lại.'
        ],
        visualCue: 'Gà và rau củ phủ bóng lớp bơ mật ong thơm nồng hương thảo.',
        caution: 'Cắt khoai tây và cà rốt miếng vừa phải để chín cùng lúc với thịt gà.'
      },
      {
        phase: 'Nướng một khay vàng giòn',
        title: 'Nướng gà đặt trên lớp rau củ để rau thấm trọn nước thịt ngọt',
        heat: '185°C → 200°C',
        durationMin: 35,
        actions: [
          'Làm nóng lò nướng hoặc nồi chiên không dầu ở 185°C. Trải giấy nến lót khay, dàn khoai tây cà rốt xuống dưới đáy rồi đặt các miếng gà (ngửa mặt da lên trên) lên trên lớp rau củ.',
          'Nướng 25 phút ở 185°C; sau đó phết lại phần nước thịt mật ong dưới khay lên mặt da gà, đảo nhẹ rau củ rồi tăng 200°C nướng thêm 8–10 phút đến khi da gà vàng óng giòn thơm và khoai chín bùi.',
          'Để gà nghỉ 5 phút rồi bày ra đĩa cùng khoai tây cà rốt nướng.'
        ],
        visualCue: 'Da gà vàng nâu mật ong óng ả, thịt mọng nước, khoai cà rốt mềm bùi xém cạnh.',
        caution: 'Nếu da gà sém nhanh trước khi thịt chín, che hờ một tờ giấy bạc lên mặt da ở 10 phút cuối.'
      }
    ],
    servingGuide: 'Dùng nóng trực tiếp cùng rau củ nướng dưới khay và bánh mì giòn hoặc salad trộn dầu giấm.'
  },

  salad_caesar_ga_nuong: {
    prepChecklist: [
      'Xà lách Romaine (200g): Tách lá, rửa sạch ngâm nước muối loãng rồi vẩy thật khô ráo, bọc khăn giấy cho vào ngăn mát tủ lạnh 15 phút để lá rau giòn rụm.',
      'Ức gà (250g): Xẻ ngang cho dày đều 1,5cm, thấm khô ướp chút muối tiêu và dầu ô liu 10 phút.',
      'Trứng gà (2 quả): Luộc chín 8 phút bóc vỏ bổ múi cau. Bánh mì (1 ổ): Cắt khối vuông 1,5cm.'
    ],
    steps: [
      {
        phase: 'Áp chảo gà & nướng bánh mì',
        title: 'Áp chảo ức gà mềm mọng không khô và rang bánh mì bơ tỏi giòn',
        heat: 'Lửa vừa',
        durationMin: 10,
        actions: [
          'Làm nóng chảo với 15ml dầu ô liu, áp chảo ức gà lửa vừa khoảng 4 phút mỗi mặt (đậy nắp 2 phút cuối giúp ức gà chín mềm mọng nước). Gắp ra đĩa để nghỉ 5 phút rồi thái lát xéo dày 1cm.',
          'Cho 5ml dầu ô liu và chút tỏi băm vào chảo đảo bánh mì cắt vuông lửa nhỏ 3 phút đến khi vàng giòn rụm (Croutons), trút ra bát để nguội.'
        ],
        visualCue: 'Lát ức gà trắng mọng không khô bã; bánh mì vuông vàng giòn thơm mùi tỏi.',
        caution: 'Đừng áp chảo ức gà quá lâu làm mất nước khiến thịt bị khô.'
      },
      {
        phase: 'Pha sốt Caesar',
        title: 'Đánh sốt Caesar béo thanh chuẩn vị',
        heat: 'Không dùng lửa',
        durationMin: 3,
        actions: [
          'Trộn thật đều trong bát: 45g sốt Mayonnaise, nước cốt 1/2 quả chanh tươi, 1/2 phần phô mai Parmesan bào mịn (15g), 1/2 thìa cà phê tỏi băm cực nhuyễn, 1/2 thìa cà phê tiêu đen và 1 thìa canh nước lọc cho sốt sánh mượt dễ phủ lá rau.'
        ],
        visualCue: 'Sốt màu trắng ngà sánh mịn, vị béo thanh chua dịu thơm phô mai.',
        caution: 'Băm tỏi thật nhuyễn hoặc nghiền nhỏ để khi ăn không bị cắn phải miếng tỏi sống cay nồng.'
      },
      {
        phase: 'Trộn salad giòn tươi',
        title: 'Trộn nhẹ xà lách lạnh với sốt và xếp đầy đủ topping',
        heat: 'Không dùng lửa',
        durationMin: 2,
        actions: [
          'Cắt hoặc xé xà lách giòn lạnh thành khúc 4cm vào tô lớn, rưới 2/3 lượng sốt Caesar trộn thật nhẹ tay cho lá rau áo đều lớp sốt mỏng.',
          'Bày rau ra đĩa lớn, xếp lát ức gà áp chảo, trứng luộc bổ múi, bánh mì nướng giòn, rưới nốt sốt và phủ phô mai Parmesan còn lại lên trên.'
        ],
        visualCue: 'Đĩa salad tươi giòn rực rỡ, đậm đà hương vị nhà hàng Âu.',
        caution: 'Chỉ trộn sốt ngay trước lúc ăn để xà lách và bánh mì nướng giữ trọn độ giòn.'
      }
    ],
    servingGuide: 'Thưởng thức ngay như bữa chính Eat-Clean lành mạnh hoặc món khai vị chống ngấy.'
  },

  // ================= 9 MÓN LẨU CHI TIẾT =================
  lau_thai_hai_san: {
    prepChecklist: [
      'Xương ống heo (500g): Ngâm nước muối, chần sôi 5 phút rồi rửa sạch sẽ để nước lẩu ngọt trong.',
      'Hải sản & thịt nhúng: Tôm sú cắt râu rút chỉ; mực ống khứa vảy rồng cắt miếng vừa; ngao ngâm nước ớt 1 giờ chà sạch vỏ; ba chỉ bò Mỹ xếp cuộn ra đĩa riêng.',
      'Đồ nhúng rau nấm: Rau muống nhặt khúc, cải thảo cắt khúc, nấm kim châm cắt gốc rửa ráo, đậu phụ rán/trắng cắt miếng vuông, bún tươi.',
      'Thảo mộc Thái: Sả cây đập dập cắt khúc 5cm, riềng thái lát, lá chanh vò nhẹ, dứa cắt lát, cà chua bổ múi cau, me vắt ngâm nước sôi lọc lấy cốt.'
    ],
    steps: [
      {
        phase: 'Ninh nước dùng ngọt',
        title: 'Ninh xương heo với dứa làm nền nước lẩu ngọt sâu',
        heat: 'Lửa lớn → Lửa nhỏ',
        durationMin: 30,
        actions: [
          'Cho xương ống heo đã chần sạch, 2,2 lít nước lạnh và 1/2 lượng dứa cắt lát vào nồi lớn, đun sôi rồi hớt sạch bọt.',
          'Hạ lửa vừa nhỏ ninh 25–30 phút cho xương ra hết vị ngọt thanh.'
        ],
        visualCue: 'Nước dùng trong veo, thơm ngọt tự nhiên.',
        caution: 'Hớt bọt kỹ ở 10 phút đầu để nồi lẩu đẹp mắt.'
      },
      {
        phase: 'Xào cốt lẩu Thái',
        title: 'Phi thơm sả riềng, sa tế và sốt Tom Yum dậy màu đỏ cam rực rỡ',
        heat: 'Lửa vừa',
        durationMin: 6,
        actions: [
          'Làm nóng chảo với 2 thìa dầu ăn, phi thơm sả đập dập, riềng lát và hành tỏi băm.',
          'Cho cà chua múi cau, nửa dứa còn lại, 30g sa tế tôm và 90g sốt lẩu Tom Yum vào đảo đều 3 phút cho lên màu đỏ cam thơm ngào ngạt.'
        ],
        visualCue: 'Chảo cốt lẩu đỏ cam óng ánh, tỏa mùi sả riềng chua cay nồng nàn.',
        caution: 'Xào kỹ cốt lẩu ở chảo riêng trước khi trút vào nồi nước xương sẽ giúp hương vị thơm sâu gấp đôi.'
      },
      {
        phase: 'Nêm vị chua cay chuẩn',
        title: 'Hoàn chỉnh nồi nước lẩu chua cay mặn ngọt hài hòa',
        heat: 'Lửa vừa',
        durationMin: 5,
        actions: [
          'Trút toàn bộ chảo cốt lẩu vào nồi nước xương (vớt bỏ xương ống cho rộng nồi lẩu).',
          'Đổ nước cốt me, nêm 45ml nước mắm, 40g đường phèn, 1/2 thìa cà phê muối và lá chanh vò nhẹ, đun sôi lại 5 phút.',
          'Nếm lại: nước lẩu phải hơi đậm vị chua cay một chút vì khi nhúng rau và hải sản sẽ dịu lại là vừa vặn.'
        ],
        visualCue: 'Nồi nước lẩu sôi bùng màu đỏ cam đẹp mắt, mùi lá chanh sả riềng cực kích thích.',
        caution: 'Lá chanh chỉ thả vào bước cuối để không bị đắng nước.'
      },
      {
        phase: 'Bày bàn & nhúng lẩu',
        title: 'Thứ tự nhúng chuẩn để nước lẩu càng ăn càng ngọt',
        heat: 'Bếp lẩu lửa vừa',
        durationMin: 5,
        actions: [
          'Chuyển nồi sang bếp lẩu giữa bàn. Thả đậu phụ, ngao và nấm trước cho nước lẩu thêm ngọt hải sản.',
          'Nhúng tôm, mực (2 phút chín tới) và nhúng nhanh ba chỉ bò Mỹ (10–15 giây vừa tái mềm), cuối cùng nhúng rau muống cải thảo ăn kèm bún tươi và muối ớt chanh.'
        ],
        visualCue: 'Bàn lẩu xum tụ nóng hổi, hải sản tươi giòn, thịt bò mềm ngọt.',
        caution: 'Chuẩn bị thêm 1 ấm nước sôi hoặc nước dùng dự phòng để châm thêm nếu ăn lâu.'
      }
    ],
    servingGuide: 'Chấm hải sản với muối tiêu chanh ớt xanh, chấm thịt bò với nước mắm ớt hoặc sa tế chanh; ăn kèm bún tươi hoặc mì trứng.'
  },

  lau_rieu_cua_bap_bo: {
    prepChecklist: [
      'Cua đồng xay (500g): Hòa cùng 1 lít nước lạnh, dùng tay bóp tan thịt cua rồi lọc qua rây mịn 2–3 lần bỏ hoàn toàn xác vỏ. Khều phần gạch vàng trong mai cua (nếu có) ra bát nhỏ.',
      'Sườn non / sườn sụn (400g): Chần sôi 4 phút rửa sạch. Bắp bò (400g): Thái lát mỏng xếp ra đĩa cùng vài sợi gừng.',
      'Đậu phụ (300g): Cắt khối vuông rán vàng giòn. Cà chua (300g) bổ múi cau. Hành tím (60g) thái lát phi thật vàng giòn.',
      'Rau ăn kèm: Hoa chuối bào, rau muống chẻ, xà lách, tía tô, kinh giới rửa sạch để ráo; bún tươi.'
    ],
    steps: [
      {
        phase: 'Hầm sườn & chưng gạch',
        title: 'Hầm sườn sụn lấy nước ngọt và xào cà chua gạch cua',
        heat: 'Lửa vừa → Lửa nhỏ',
        durationMin: 25,
        actions: [
          'Hầm sườn sụn với 1,2 lít nước lạnh trong 25 phút cho sườn mềm giòn sụn, hớt bọt kỹ.',
          'Phi thơm 1/3 hành tím phi với dầu ăn, cho gạch cua và 2/3 cà chua vào xào mềm lên màu đỏ cam óng ánh rồi tắt bếp.'
        ],
        visualCue: 'Sườn sụn mềm giòn nước trong; sốt cà chua gạch cua đỏ cam bóng mượt.',
        caution: 'Giữ lại 2/3 hành phi giòn để rắc mặt nồi lẩu tạo hương thơm đặc trưng.'
      },
      {
        phase: 'Nấu đóng tảng riêu cua',
        title: 'Đun lửa nhỏ khuấy nhẹ để riêu cua kết mảng dày không vỡ',
        heat: 'Lửa nhỏ vừa',
        durationMin: 12,
        actions: [
          'Cho 1/2 thìa cà phê muối vào nồi nước cua đã lọc, đặt lên bếp lửa vừa, khuấy nhẹ tay theo 1 chiều trong 4 phút đầu để thịt cua không dính đáy nồi.',
          'Khi thấy nước nóng già và thịt cua bắt đầu kết váng nổi lên mặt thì NGỪNG KHUẤY và hạ lửa nhỏ liu riu 3 phút cho tảng riêu đóng chắc.',
          'Dùng muôi thủng nhẹ nhàng vớt toàn bộ tảng riêu cua ra đĩa riêng (như vậy khi chuyển sang nồi lẩu riêu không bị nát vụn).'
        ],
        visualCue: 'Tảng riêu cua dày xốp mềm ngọt, nước cua bên dưới trong thanh.',
        caution: 'Tuyệt đối không đun sôi bùng hay khuấy mạnh lúc riêu cua đang kết tảng.'
      },
      {
        phase: 'Pha nước lẩu giấm bỗng',
        title: 'Hòa nước cua, nước sườn sụn và nêm giấm bỗng chuẩn vị Hà Nội',
        heat: 'Lửa vừa',
        durationMin: 8,
        actions: [
          'Đổ nồi nước cua vào nồi sườn sụn, trút cà chua chưng gạch và nốt phần cà chua múi cau còn lại vào đun sôi nhẹ.',
          'Cho từ từ 120ml giấm bỗng (rượu nếp chua), 40ml nước mắm, chút muối/hạt nêm và 1/2 thìa canh mắm tôm (nếu ăn được sẽ cực dậy mùi) rồi nếm lại cho chua thanh dịu mùi bỗng rượu.'
        ],
        visualCue: 'Nồi nước lẩu thơm lừng giấm bỗng, ánh đỏ gạch cua và mềm sườn sụn.',
        caution: 'Nêm giấm bỗng từ từ từng 2 thìa để kiểm soát độ chua theo khẩu vị gia đình.'
      },
      {
        phase: 'Bày nồi & thưởng thức',
        title: 'Xếp tảng riêu cua, đậu rán, hành phi và nhúng bắp bò tái',
        heat: 'Bếp lẩu lửa vừa',
        durationMin: 3,
        actions: [
          'Đặt tảng riêu cua, đậu phụ rán vàng và rải thật nhiều hành phi giòn cùng hành lá lên trên mặt nồi lẩu.',
          'Khi ăn nhúng lát bắp bò tái mềm 10 giây, gắp rau sống thái rối và bún tươi chan nước riêu nóng hổi.'
        ],
        visualCue: 'Nồi lẩu đầy đặn riêu vàng, đậu rán, cà chua đỏ và hành phi thơm nức.',
        caution: 'Dọn kèm chén mắm tôm chanh ớt hoặc nước mắm ớt để chấm bắp bò và sườn sụn.'
      }
    ],
    servingGuide: 'Món lẩu số 1 miền Bắc, ăn kèm bún rối, rau sống thái nhỏ và nhâm nhi cùng gia đình những ngày mát trời.'
  },

  lau_vit_nau_chao: {
    prepChecklist: [
      'Thịt vịt tươi (1kg): Chà xát kỹ da và bụng vịt bằng 40g gừng giã nhuyễn + 2 thìa canh muối hạt + chút rượu trắng (hoặc chanh) trong 5 phút để khử hoàn toàn mùi hôi vịt, rửa thật sạch, để ráo chặt miếng vừa ăn cỡ 4cm.',
      'Khoai môn cao (400g): Đeo găng tay gọt vỏ (tránh ngứa tay), cắt khối vuông 3,5cm, rửa sạch để ráo.',
      'Chao trắng/chao môn (150g): Lấy cả cái lẫn nước nghiền thật nhuyễn mịn; chia 2/3 để ướp & nấu vịt, 1/3 để pha nước chấm.',
      'Rau muống (cọng giòn) và cải xanh rửa sạch để ráo; bún tươi.'
    ],
    steps: [
      {
        phase: 'Ướp vịt thấm chao',
        title: 'Ướp thịt vịt với chao nghiền và hành tỏi sả 30 phút',
        heat: 'Không dùng lửa',
        durationMin: 30,
        actions: [
          'Trộn thịt vịt với 2/3 lượng chao nghiền, hành tím băm, tỏi băm, 25g đường, 1/2 thìa cà phê muối và chút tiêu xay.',
          'Bóp nhẹ cho chao phủ đều từng miếng vịt và ướp 30–40 phút.'
        ],
        visualCue: 'Thịt vịt thấm lớp chao mịn thơm béo đặc trưng.',
        caution: 'Chao đã mặn sẵn nên chỉ thêm rất ít muối lúc ướp.'
      },
      {
        phase: 'Chiên sơ khoai môn',
        title: 'Chiên khoai môn xém vàng lớp vỏ ngoài để nấu không bị nát',
        heat: 'Lửa vừa lớn',
        durationMin: 7,
        actions: [
          'Làm nóng chảo với dầu ăn, cho khoai môn vào chiên lửa vừa 5–6 phút đến khi các mặt khoai se cứng và chuyển màu vàng nhạt thì vớt ra giấy thấm dầu.'
        ],
        visualCue: 'Khối khoai môn có lớp vỏ ngoài săn vàng, bên trong vẫn còn cứng nhẹ để tiếp tục hầm.',
        caution: 'Bước chiên sơ giúp khoai môn khi hầm chín bùi dẻo nguyên khối, không bị tan nát làm đục nồi lẩu.'
      },
      {
        phase: 'Xào săn & hầm nước dừa',
        title: 'Xào săn thịt vịt với sả và hầm mềm cùng nước dừa tươi',
        heat: 'Lửa lớn → Lửa vừa',
        durationMin: 30,
        actions: [
          'Phi thơm sả đập dập và hành tỏi trong nồi lớn, trút toàn bộ thịt vịt đã ướp vào đảo săn trên lửa lớn 5 phút cho vịt tươm bớt mỡ và thơm nồng mùi chao.',
          'Đổ 600ml nước dừa xiêm tươi và 800ml nước sôi vào nồi, đun sôi hớt bọt rồi hạ lửa vừa nhỏ nấu 20–25 phút cho thịt vịt chín mềm.'
        ],
        visualCue: 'Thịt vịt mềm ngọt không dai, nước lẩu màu trắng ngà béo thơm mùi chao và nước dừa.',
        caution: 'Hớt bớt lớp váng mỡ vịt nổi trên mặt nếu bạn thích nước lẩu thanh nhẹ ít béo.'
      },
      {
        phase: 'Thả khoai & pha chao chấm',
        title: 'Hầm khoai môn bùi dẻo và pha chén chao chanh ớt thần thánh',
        heat: 'Lửa vừa',
        durationMin: 10,
        actions: [
          'Thả khoai môn đã chiên sơ và đậu phụ vào nồi lẩu nấu thêm 8–10 phút cho khoai chín bùi mềm. Nêm nếm lại với đường và chút chao cho hài hòa vị mặn béo ngọt dịu.',
          'Pha chao chấm: Dầm 1/3 lượng chao còn lại với 1,5 thìa cà phê đường, ớt băm nhuyễn và nước cốt 1/2 quả chanh khuấy sánh mịn.',
          'Đặt nồi lên bếp lẩu, nhúng rau muống và dùng nóng cùng bún tươi.'
        ],
        visualCue: 'Khoai môn mềm bùi, nước lẩu sánh béo nhẹ, chén chao chấm chua cay ngọt cực đưa miệng.',
        caution: 'Thịt vịt nấu chao chấm với chao chanh đường ớt là linh hồn của món ăn.'
      }
    ],
    servingGuide: 'Nhúng ngập cọng rau muống giòn, gắp miếng thịt vịt mềm và khoai môn bùi chấm chao ớt ăn kèm bún tươi.'
  },

  lau_ech_mang_cay: {
    prepChecklist: [
      'Ếch đồng làm sạch (800g): Bóp muối chanh rửa sạch, thấm thật khô rồi chặt miếng vừa ăn (để nguyên đùi ếch cho đẹp). Ướp ếch 15 phút với nước cốt nghệ, 1 thìa nước mắm, tỏi băm và tiêu.',
      'Măng chua tươi (500g): Xé sợi vừa, cho vào nồi nước luộc sôi 2 lần (mỗi lần 4 phút), đổ bỏ nước luộc rồi rửa sạch vắt ráo để khử hoàn toàn vị hăng chát.',
      'Xương ống heo (400g) chần sạch để ninh nước dùng. Đậu phụ rán (250g); rau muống, lá lốt, mùi tàu, tía tô rửa sạch.'
    ],
    steps: [
      {
        phase: 'Ninh nước dùng & chiên sơ ếch',
        title: 'Chiên sơ ếch vàng thơm để thịt ếch săn chắc không bị bở',
        heat: 'Lửa vừa lớn',
        durationMin: 25,
        actions: [
          'Bắc nồi ninh xương heo với 1,8 lít nước trong 25 phút lấy nước dùng ngọt.',
          'Trong lúc đó, làm nóng chảo dầu, cho thịt ếch đã ướp vào chiên nhanh 3–4 phút cho bề mặt vàng ươm săn chắc rồi vớt ra giấy thấm dầu.'
        ],
        visualCue: 'Miếng đùi ếch vàng nghệ đẹp mắt, thịt săn chắc ngọt bên trong.',
        caution: 'Chiên nhanh lửa vừa lớn, không chiên quá lâu làm thịt ếch khô.'
      },
      {
        phase: 'Xào măng cay với ếch',
        title: 'Xào thấm măng chua sa tế cùng ếch và lá lốt dậy mùi',
        heat: 'Lửa vừa lớn',
        durationMin: 6,
        actions: [
          'Phi thơm sả, hành tím, tỏi băm và 25g sa tế tôm trên chảo lớn.',
          'Trút măng chua đã vắt ráo vào đảo đều 3 phút cùng 1 thìa canh nước mắm và 1 thìa cà phê đường cho măng thấm dầu sa tế vàng óng.',
          'Cho thịt ếch chiên sơ và 1/2 lá lốt thái to vào đảo chung thêm 2 phút cho thấm gia vị rồi trút đĩa ếch xào măng ra bày cạnh nồi lẩu.'
        ],
        visualCue: 'Đĩa ếch xào măng vàng óng cay thơm mùi sa tế và lá lốt, có thể ăn trực tiếp ngay.',
        caution: 'Chừa lại 1 ít măng xào thả vào nồi nước lẩu để tăng độ chua thanh.'
      },
      {
        phase: 'Nấu nước lẩu chua cay',
        title: 'Hoàn thiện nồi nước lẩu măng cay hài hòa vị giấm bỗng',
        heat: 'Lửa vừa',
        durationMin: 6,
        actions: [
          'Lọc lấy nước ninh xương heo cho vào nồi lẩu, thêm 1 ít măng xào, 15g sa tế còn lại, 60ml giấm bỗng, 20ml nước mắm và 15g đường.',
          'Đun sôi 5 phút, nêm lại vị chua dịu – cay ấm – ngọt xương rồi thả đậu phụ rán và vài lá mùi tàu lên mặt.'
        ],
        visualCue: 'Nước lẩu ánh đỏ cam trong đẹp, thơm mùi măng chua và sa tế.',
        caution: 'Điều chỉnh lượng sa tế và ớt tùy độ ăn cay của cả nhà.'
      },
      {
        phase: 'Thưởng thức nóng',
        title: 'Trút ếch xào măng vào nồi lẩu sôi và nhúng rau muống',
        heat: 'Bếp lẩu lửa vừa',
        durationMin: 3,
        actions: [
          'Khi ăn, trút từng phần ếch xào măng vào nồi lẩu đang sôi đun 2 phút cho thịt ếch nóng đậm thấm nước dùng.',
          'Nhúng rau muống, lá lốt, tía tô và ăn kèm bún tươi cùng muối tiêu chanh ớt.'
        ],
        visualCue: 'Thịt ếch chắc ngọt nóng hổi, măng chua giòn sần sật.',
        caution: 'Không thả hết cả đĩa ếch ngay từ đầu để thịt ếch luôn săn ngọt không bị nát.'
      }
    ],
    servingGuide: 'Chấm đùi ếch với muối tiêu chanh ớt, ăn kèm măng chua giòn, đậu phụ rán, rau muống và bún tươi.'
  },

  lau_ga_ot_hiem: {
    prepChecklist: [
      'Thịt gà ta (1kg): Chọn gà ta thả vườn thịt chắc; chà muối gừng rửa sạch, thấm thật khô rồi chặt miếng lớn vừa ăn cỡ 4–5cm.',
      'Ớt hiểm xanh/đỏ (40g): Rửa sạch, dùng sống dao đập dập nhẹ cho nứt vỏ (không băm nhỏ) để tỏa hương thơm nồng cay dịu.',
      'Nấm hương khô (50g) ngâm nở rửa sạch cắt chân; ngô ngọt (300g) cắt khoanh 3cm; nấm kim châm, cải thảo rửa ráo.'
    ],
    steps: [
      {
        phase: 'Ướp & chiên vàng da gà',
        title: 'Ướp gà với ớt hiểm rồi chiên sơ săn da khóa ngọt',
        heat: 'Lửa vừa lớn',
        durationMin: 25,
        actions: [
          'Ướp thịt gà 20 phút với 1/3 lượng ớt hiểm đập dập, 1,5 thìa canh nước mắm, 1/2 thìa cà phê muối, 1/2 thìa cà phê tiêu và tỏi băm.',
          'Đun nóng chảo dầu, cho gà vào chiên sơ lửa lớn 4–5 phút đến khi lớp da gà săn lại chuyển màu vàng óng thơm phức rồi vớt ra giấy thấm dầu.'
        ],
        visualCue: 'Miếng gà vàng da săn chắc, bên trong vẫn giữ trọn nước thịt ngọt.',
        caution: 'Chiên sơ giúp khi hầm gà không bị rã thịt và da gà ăn giòn sần sật rất ngon.'
      },
      {
        phase: 'Nấu nước dừa ngô nấm',
        title: 'Ninh nước dừa tươi với ngô ngọt, sả và nấm hương',
        heat: 'Lửa vừa',
        durationMin: 15,
        actions: [
          'Đặt nồi lớn với 500ml nước dừa tươi, 1,2 lít nước lọc, sả đập dập, hành tây bổ múi, ngô ngọt cắt khoanh và nấm hương.',
          'Đun sôi hớt bọt rồi nấu lửa vừa 12–15 phút cho ngô và nấm tiết vị ngọt thanh tự nhiên.'
        ],
        visualCue: 'Nước dùng trong thơm ngọt mùi nấm hương và bắp Mỹ.',
        caution: 'Nước dừa tươi giúp trung hòa độ cay nồng của ớt hiểm tạo hậu ngọt rất dễ chịu.'
      },
      {
        phase: 'Tiềm gà ớt hiểm',
        title: 'Hầm gà mềm thấm vị cay ấm đặc trưng',
        heat: 'Lửa nhỏ vừa',
        durationMin: 20,
        actions: [
          'Cho thịt gà đã chiên sơ và nốt 2/3 lượng ớt hiểm đập dập vào nồi nước dùng.',
          'Hạ lửa vừa nhỏ hầm thêm 18–20 phút cho thịt gà chín mềm vừa (gà ta ăn hơi dai giòn mới ngon).',
          'Nêm lại 25ml nước mắm, muối và 20g đường phèn cho tròn vị ngọt thanh cay nồng.'
        ],
        visualCue: 'Nồi lẩu nổi sắc xanh đỏ của ớt hiểm, màu vàng bắp Mỹ và thịt gà bóng đẹp.',
        caution: 'Nếu có người không ăn cay nhiều, cho 1/2 lượng ớt hiểm trước rồi thêm dần theo khẩu vị.'
      },
      {
        phase: 'Nhúng rau nấm thưởng thức',
        title: 'Nhúng nấm kim châm, cải thảo và chấm muối ớt chanh',
        heat: 'Bếp lẩu lửa vừa',
        durationMin: 3,
        actions: [
          'Chuyển nồi sang bếp lẩu, nhúng nấm kim châm và cải thảo (hoặc rau xà lách xoong) ăn kèm bún tươi hoặc mì trứng.'
        ],
        visualCue: 'Nước lẩu cay ấm dễ chịu, thịt gà mềm ngọt thơm nồng.',
        caution: 'Pha thêm chén nước tương ớt hoặc muối tiêu chanh để chấm thịt gà.'
      }
    ],
    servingGuide: 'Cực kỳ hợp ăn vào buổi tối trời se lạnh cùng bún tươi, mì trứng và đĩa nấm rau xanh.'
  },

  lau_ca_tam_mang_chua: {
    prepChecklist: [
      'Cá tầm tươi (900g): Dội nhanh nước nóng khoảng 70°C lên mình cá rồi dùng dao cạo sạch lớp nhớt trắng bám trên da; rửa kỹ lại bằng muối và gừng. Tách phần đầu và xương sống chặt khúc nấu nước dùng; phần thịt thân thái lát dày 1cm bày ra đĩa.',
      'Măng chua (400g) luộc sôi 2 lần vắt ráo; cà chua bổ múi cau; dứa thái lát; thì là, hành lá cắt khúc 4cm; cải thảo & rau muống rửa sạch.'
    ],
    steps: [
      {
        phase: 'Xào măng dứa cà chua',
        title: 'Xào thơm sả gừng với măng chua và cà chua tạo vị chua thanh',
        heat: 'Lửa vừa',
        durationMin: 5,
        actions: [
          'Phi thơm sả đập dập và gừng lát trong nồi lẩu với 2 thìa dầu ăn.',
          'Cho 2/3 cà chua, dứa, măng chua và 25g sa tế tôm vào xào đều 3 phút cùng 1 thìa canh nước mắm cho dậy mùi.'
        ],
        visualCue: 'Măng dứa cà chua lên màu cam đỏ dịu, thơm nức mùi sả gừng.',
        caution: 'Không xào quá mặn để giữ độ thanh ngọt tinh khiết của cá tầm.'
      },
      {
        phase: 'Ninh nước lẩu xương cá',
        title: 'Ninh đầu xương cá tầm tạo nước lẩu ngọt thanh không tanh',
        heat: 'Lửa lớn → Lửa vừa',
        durationMin: 20,
        actions: [
          'Đổ 2 lít nước sôi vào nồi măng dứa, đun sôi bùng rồi mới thả đầu và xương sống cá tầm vào (giúp cá không tanh).',
          'Hớt bọt kỹ và ninh lửa vừa 18–20 phút. Nêm 60ml giấm bỗng, 30ml nước mắm, 25g đường và chút muối cho vị chua dịu hài hòa.',
          'Thả nốt cà chua múi cau còn lại và vài lát ớt vào nồi.'
        ],
        visualCue: 'Nước lẩu trong màu vàng cam nhẹ, ngọt sâu thanh mát.',
        caution: 'Luôn thả cá vào khi nước đã sôi mạnh để khử hoàn toàn mùi tanh.'
      },
      {
        phase: 'Nhúng cá tầm & thì là',
        title: 'Nhúng lát cá tầm chín tới giòn sụn cùng thật nhiều rau thì là',
        heat: 'Bếp lẩu lửa vừa',
        durationMin: 3,
        actions: [
          'Đặt nồi lên bếp lẩu đang sôi, nhúng từng lát cá tầm trong 1,5–2 phút đến khi thịt cá chuyển trắng đục và sụn giòn sần sật thì gắp ra ngay.',
          'Nhúng thật nhiều rau thì là, cải thảo, rau muống và ăn kèm bún tươi.'
        ],
        visualCue: 'Miếng cá tầm trắng mịn béo nhẹ, sụn giòn tan, không có xương dăm.',
        caution: 'Pha chén nước mắm ngon cắt nhiều ớt lát và chút gừng băm để chấm cá tầm.'
      }
    ],
    servingGuide: 'Thưởng thức nóng cùng bún tươi, rau thì là và nước mắm ớt — món lẩu cá sang trọng cực kỳ thanh nhẹ.'
  },

  lau_bo_nhung_dam: {
    prepChecklist: [
      'Thịt bò thăn (400g) & ba chỉ bò Mỹ (300g): Thái lát thật mỏng, xếp xen kẽ lên đĩa lớn cùng hành tây thái khoanh mỏng và vài sợi gừng.',
      'Dứa (200g): 1 nửa băm nhỏ thả nồi nước nhúng cho ngọt thơm; 1 nửa cắt thanh dài để cuốn bánh tráng.',
      'Mâm rau cuốn: Bánh tráng cuốn, bún tươi, xà lách, rau thơm (húng quế, diếp cá, tía tô), dưa leo thái thanh dài.'
    ],
    steps: [
      {
        phase: 'Nấu nước lẩu dấm dừa',
        title: 'Nấu nước nhúng dừa tươi giấm gạo thơm mùi sả và dứa',
        heat: 'Lửa vừa',
        durationMin: 12,
        actions: [
          'Phi thơm 80g sả đập dập và tỏi băm với 1 thìa dầu trong nồi lẩu.',
          'Đổ 800ml nước dừa xiêm tươi và 500ml nước lọc vào nồi, thả dứa băm nhỏ vào đun sôi.',
          'Nêm 120ml giấm gạo, 45g đường phèn và 1 thìa cà phê muối, đun liu riu 8 phút rồi nếm thử đạt vị chua thanh ngọt dịu dễ chịu (không bị gắt mùi giấm).'
        ],
        visualCue: 'Nồi nước nhúng trong hơi ánh vàng nhẹ của dứa, bốc mùi thơm dịu của sả và nước dừa.',
        caution: 'Nếu dùng giấm nuôi độ chua mạnh, bắt đầu từ 80ml rồi thêm dần theo khẩu vị.'
      },
      {
        phase: 'Pha nước chấm',
        title: 'Pha nước mắm chua ngọt tỏi ớt (hoặc mắm nêm dứa chuẩn Nam Bộ)',
        heat: 'Không dùng lửa',
        durationMin: 4,
        actions: [
          'Hòa tan 50ml nước mắm ngon, 30g đường, 120ml nước ấm, nước cốt chanh cùng tỏi ớt băm nhuyễn (nếu nhà có mắm nêm, pha mắm nêm với dứa băm, đường, tỏi ớt sả băm là đúng bài nhất!).'
        ],
        visualCue: 'Chén nước chấm hài hòa vị mặn ngọt cay thơm.',
        caution: 'Dọn sẵn chén nước ấm để mọi người nhúng nhanh bánh tráng khi cuốn.'
      },
      {
        phase: 'Nhúng bò tái & cuốn bánh tráng',
        title: 'Nhúng bò 10–15 giây cho mềm ngọt và cuốn tròn đầy rau sống',
        heat: 'Bếp lẩu lửa vừa',
        durationMin: 3,
        actions: [
          'Giữ nồi nước dấm dừa sôi nhẹ giữa bàn; thả thêm vài khoanh hành tây vào nồi cho ngọt.',
          'Nhúng lát thịt bò vào nước sôi đúng 10–15 giây vừa chuyển màu tái hồng là vớt ra ngay đặt lên bánh tráng cùng xà lách, rau thơm, dưa leo, dứa và bún tươi, cuốn chặt tay chấm ngập nước chấm.'
        ],
        visualCue: 'Thịt bò mềm ngọt thấm vị chua thanh của nước dừa dấm, ăn cùng rau sống cực kỳ mát lành không ngấy.',
        caution: 'Không nhúng thịt bò quá lâu khiến bò chín già bị dai.'
      }
    ],
    servingGuide: 'Món lẩu tiệc tại nhà gọn sạch, ít dầu mỡ và rất dễ ăn cho cả người lớn lẫn trẻ em.'
  },

  lau_kim_chi_bo_my: {
    prepChecklist: [
      'Kim chi cải thảo chua vừa (500g): Cắt khúc 4cm, giữ toàn bộ nước kim chi.',
      'Ba chỉ bò Mỹ (500g) để rã đông mềm; đậu hũ non (300g) cắt khoanh dày 1,5cm; nấm kim châm, cải thảo, hành tây, hành lá cắt xéo; mì Ramen.',
      'Nước dùng: Chuẩn bị 1,8 lít nước lọc (hoặc nước hầm xương / nước luộc gà càng đậm).'
    ],
    steps: [
      {
        phase: 'Xào kim chi & sốt Hàn',
        title: 'Xào thơm kim chi với dầu mè và Gochujang dậy màu đỏ rực',
        heat: 'Lửa vừa',
        durationMin: 5,
        actions: [
          'Làm nóng nồi lẩu với 25ml dầu mè và 25g tỏi băm, cho kim chi cắt khúc và 60g tương ớt Hàn Quốc Gochujang vào xào đều 4 phút.'
        ],
        visualCue: 'Kim chi bóng dầu mè đỏ rực, tỏa hương chua cay chuẩn quán Hàn.',
        caution: 'Xào kim chi trước giúp vị chua dịu lại và thơm nồng hơn nhiều so với luộc trực tiếp.'
      },
      {
        phase: 'Nấu nước lẩu đậm đà',
        title: 'Đun sôi nước lẩu kim chi cân bằng vị chua cay ngọt',
        heat: 'Lửa vừa lớn',
        durationMin: 12,
        actions: [
          'Đổ 1,8 lít nước cùng toàn bộ nước kim chi và hành tây thái múi vào nồi, đun sôi 10 phút.',
          'Nêm 30ml nước tương và 20g đường, nếm thử cho hài hòa vị chua cay ấm nóng.'
        ],
        visualCue: 'Nồi nước lẩu đỏ cam hấp dẫn, sôi sùng sục thơm nức.',
        caution: 'Có thể thêm vài lát ớt tươi nếu gia đình thích ăn cay đậm.'
      },
      {
        phase: 'Xếp topping & thưởng thức',
        title: 'Bày đậu hũ non, nấm, cải thảo, nhúng bò Mỹ và thả mì Ramen',
        heat: 'Bếp lẩu lửa vừa',
        durationMin: 5,
        actions: [
          'Xếp đẹp đậu hũ non, nấm kim châm, cải thảo và hành lá cắt xéo xung quanh nồi.',
          'Đặt lên bếp lẩu nhúng ba chỉ bò Mỹ béo mềm 15 giây, cuối bữa thả vắt mì Ramen vào nấu 3 phút cho sợi mì thấm đẫm nước lẩu kim chi.'
        ],
        visualCue: 'Nồi lẩu đầy màu sắc chuẩn phong cách Hàn Quốc, càng nấu càng sánh ngon.',
        caution: 'Thả mì Ramen ở lượt sau để tinh bột mì không làm đặc nước quá sớm.'
      }
    ],
    servingGuide: 'Ngon tuyệt khi ăn nóng kèm phô mai kéo sợi (tùy chọn) và chén nước tương chấm có thêm chút dầu mè ớt.'
  },

  lau_cay_tu_xuyen_mala: {
    prepChecklist: [
      'Gói cốt lẩu cay Tứ Xuyên Mala (1 gói): Kiểm tra độ cay trên gói — nếu ăn cay vừa, chỉ dùng 2/3 gói và vớt bớt lớp ớt khô nếu cần.',
      'Topping nhúng chuẩn Haidilao: Ba chỉ bò Mỹ (500g), tôm sú (250g), đậu phụ rán/váng đậu (250g), nấm kim châm, nấm đùi gà/nấm rơm, cải thảo, khoai tây thái lát thật mỏng 2mm, mì Ramen.',
      'Chuẩn bị gừng lát, tỏi băm và hành lá cắt nhỏ.'
    ],
    steps: [
      {
        phase: 'Nấu nước lẩu Mala',
        title: 'Xào thơm gừng tỏi với cốt lẩu Mala cho dậy hương hoa tiêu',
        heat: 'Lửa nhỏ → Lửa lớn',
        durationMin: 12,
        actions: [
          'Phi thơm 30g gừng thái lát, 1/2 lượng tỏi và đầu hành trắng với 1 thìa dầu trong nồi lẩu.',
          'Cho gói cốt lẩu Tứ Xuyên vào đảo lửa nhỏ 1 phút cho tan đều thơm nồng, sau đó đổ 2 lít nước sôi (hoặc nước hầm xương) vào đun sôi liu riu 10 phút cho gia vị thảo mộc hoa tiêu bung tỏa.'
        ],
        visualCue: 'Nồi lẩu đỏ rực lớp dầu ớt óng ánh, tỏa mùi thơm cay tê đặc trưng Tứ Xuyên.',
        caution: 'Nếu nhà có người không ăn cay, dùng nồi lẩu 2 ngăn (1 bên Mala cay, 1 bên nước hầm xương nấm thanh ngọt).'
      },
      {
        phase: 'Pha sốt chấm chuẩn quán',
        title: 'Pha bát sốt dầu mè tỏi giúp dịu cay và tôn ngọt thịt bò',
        heat: 'Không dùng lửa',
        durationMin: 3,
        actions: [
          'Pha cho mỗi người 1 bát chấm gồm: 1 thìa canh dầu mè thơm, 1 thìa cà phê dầu hào, 1 thìa cà phê tỏi băm nhuyễn, hành lá rau mùi cắt nhỏ (và chút đậu phộng giã nhỏ nếu thích).'
        ],
        visualCue: 'Bát sốt chấm thơm nức mùi dầu mè tỏi, giúp bao bọc vòm miệng đỡ rát cay.',
        caution: 'Sốt dầu mè tỏi là "bí kíp" giúp ăn lẩu Tứ Xuyên cay tê mà vẫn êm bụng.'
      },
      {
        phase: 'Nhúng lẩu đúng thời gian',
        title: 'Nhúng nhanh thịt bò, váng đậu, khoai tây lát và rau nấm',
        heat: 'Bếp lẩu lửa vừa',
        durationMin: 5,
        actions: [
          'Thả khoai tây thái lát mỏng (nấu 3 phút chín bùi), váng đậu (1 phút mềm thấm sốt) và các loại nấm trước.',
          'Nhúng ba chỉ bò Mỹ 15 giây, tôm 2 phút, chấm ngập bát sốt dầu mè tỏi rồi thưởng thức nóng.'
        ],
        visualCue: 'Thịt bò mềm ngọt tê nhẹ đầu lưỡi, khoai tây và váng đậu thấm đẫm hương vị Mala.',
        caution: 'Nhớ chuẩn bị nước mát hoặc trà bí đao bên cạnh để giải nhiệt khi ăn cay.'
      }
    ],
    servingGuide: 'Thưởng thức nóng tại bàn cùng bát sốt dầu mè tỏi, mì Ramen và đồ uống mát lạnh.'
  }
};
