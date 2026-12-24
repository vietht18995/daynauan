/**
 * Hướng dẫn nấu ăn cầm tay chỉ việc siêu chi tiết — Nhóm 1: Việt Nam Miền Bắc & Miền Trung (15 món).
 */
export const GUIDES_VN_NORTH_CENTRAL = {
  pho_bo_ha_noi: {
    prepChecklist: [
      'Xương ống bò (600g cho 2 người): Rửa sạch, ngâm trong thau nước lạnh pha 2 thìa canh muối + 1 chén giấm gạo khoảng 30–45 phút để rút hết máu thừa và mùi hôi bò.',
      'Thịt nạm bò: Rửa bằng nước muối pha gừng đập dập, để nguyên tảng lớn (khi luộc mới ngọt và không bị khô vụn).',
      'Thịt thăn bò làm tái: Bọc màng bọc thực phẩm để ngăn đá 20 phút cho hơi se cứng rồi dùng dao sắc thái lát mỏng 1–2mm ngang thớ, rưới 1 thìa cà phê dầu ăn trộn nhẹ.',
      'Hành tây bóc vỏ (nửa củ để nguyên nướng, nửa củ thái lát thật mỏng ngâm nước đá cho giòn hết hăng). Hành lá chẻ dọc đầu trắng, lá xanh cắt nhỏ 0,5cm.',
      'Bánh phở tươi: Gỡ tơi sợi trước khi trụng để không bị vón cục.'
    ],
    steps: [
      {
        phase: 'Sơ chế xương',
        title: 'Chần xương khử mùi và rửa sạch bọt bẩn',
        heat: 'Lửa lớn',
        durationMin: 8,
        actions: [
          'Cho xương ống bò và tảng thịt nạm vào nồi, đổ ngập nước lạnh, thêm 2 lát gừng đập dập và 1 thìa cà phê muối.',
          'Đun sôi bùng trong 5–7 phút để toàn bộ tạp chất và bọt đen tiết ra hết.',
          'Đổ bỏ toàn bộ nước chần, rửa kỹ từng khúc xương và miếng nạm dưới vòi nước lạnh, cạo sạch các mảng máu đông bám quanh khớp xương và rửa sạch lòng nồi.'
        ],
        visualCue: 'Khúc xương sạch trắng, không còn mảng bọt đen hay mùi hôi nồng của bò sống.',
        caution: 'Tuyệt đối không dùng nước chần đầu để ninh vì sẽ làm nồi nước phở bị đục ngầu và có mùi gây.'
      },
      {
        phase: 'Nướng thảo mộc',
        title: 'Nướng hành gừng & rang thơm gói thảo mộc phở',
        heat: 'Lửa nhỏ',
        durationMin: 6,
        actions: [
          'Nướng nguyên củ hành tím, nửa củ hành tây và củ gừng trực tiếp trên bếp gas, nồi chiên không dầu (200°C trong 8 phút) hoặc áp chảo khô đến khi vỏ ngoài cháy xém thơm nức.',
          'Rửa nhanh hành gừng nướng dưới vòi nước, dùng dao cạo sạch lớp vỏ đen cháy rồi đập dập nhẹ củ gừng.',
          'Bắc chảo khô lửa nhỏ nhất, cho gói quế, hoa hồi, thảo quả, đinh hương, hạt mùi vào rang đảo đều tay 2–3 phút cho dậy mùi tinh dầu rồi đổ vào túi vải lọc buộc chặt.'
        ],
        visualCue: 'Hành gừng mềm xém thơm dịu; thảo mộc tỏa hương ấm đặc trưng nhưng không bị khét đen.',
        caution: 'Chỉ rang thảo mộc lửa thật nhỏ; nếu hoa hồi và quế bị cháy đen sẽ làm nước phở có vị đắng và màu thâm.'
      },
      {
        phase: 'Ninh nước dùng',
        title: 'Ninh xương bò lấy nước dùng trong veo ngọt sâu',
        heat: 'Lửa nhỏ liu riu',
        durationMin: 90,
        actions: [
          'Cho xương ống và tảng thịt nạm vào nồi, đổ 2,5–3 lít nước lạnh (cho 2–3 bát) rồi bật lửa lớn đến khi nước gần sôi lăn tăn.',
          'Hạ ngay xuống lửa nhỏ liu riu, mở vung và dùng muôi lưới hớt sạch bọt nổi lên liên tục trong 15 phút đầu.',
          'Ninh thịt nạm khoảng 45–50 phút; dùng đũa xiên thử thấy xuyên qua dễ dàng là vớt thịt nạm ra ngâm ngay vào bát nước đun sôi để nguội (giúp thịt không bị thâm đen) rồi để ráo, thái lát mỏng.',
          'Tiếp tục ninh xương thêm 40 phút nữa; sau đó thả hành gừng nướng và túi thảo mộc vào hầm cùng thêm 25–30 phút để tinh dầu thảo mộc hòa quyện.'
        ],
        visualCue: 'Nước dùng trong màu vàng nhạt óng ánh váng mỡ bò, vị ngọt dịu tự nhiên ở đầu lưỡi.',
        caution: 'Luôn mở hé nắp và giữ lửa sôi lăn tăn (không sôi sùng sục) để nước phở không bị đục.'
      },
      {
        phase: 'Nêm vị chuẩn',
        title: 'Nêm nếm nước phở tròn vị Hà Nội',
        heat: 'Lửa nhỏ',
        durationMin: 5,
        actions: [
          'Vớt bỏ túi thảo mộc và xác hành gừng ra ngoài (tránh ngâm quá lâu gây nồng hắc).',
          'Nêm khoảng 1,5 thìa cà phê muối hạt, 15g đường phèn (cho hậu vị ngọt thanh) và cuối cùng mới cho 25ml nước mắm cốt ngon.',
          'Nếm thử lại: nước phở cần hơi đậm hơn vị canh thường khoảng 10% vì khi chan vào bánh phở và thịt tái sẽ vừa vặn.'
        ],
        visualCue: 'Nước dùng thơm ấm quế hồi, ngọt xương thanh nhẹ, mặn vừa đậm đà không gắt.',
        caution: 'Cho nước mắm vào bước cuối và không đun sôi quá lâu sau khi nêm mắm để giữ mùi thơm và tránh nước bị chua.'
      },
      {
        phase: 'Hoàn thiện tô phở',
        title: 'Trụng bánh phở, xếp thịt và chan nước sôi sùng sục',
        heat: 'Lửa lớn',
        durationMin: 3,
        actions: [
          'Đun sôi nồi nước riêng, chần nóng tô sứ trước rồi cho bánh phở vào vợt nhúng 5–8 giây cho sợi phở nóng mềm, giũ ráo nước rồi cho vào tô.',
          'Xếp thịt nạm thái lát, dàn đều thịt bò tái thái mỏng lên trên (có thể dùng dao bản lớn đập nhẹ miếng thịt tái trước khi xếp cho mềm hơn).',
          'Rải hành tây thái mỏng, đầu hành chẻ và hành lá ngò rí lên trên. Bật lửa lớn cho nồi nước phở sôi bùng rồi múc chan thẳng lên lớp thịt bò tái.'
        ],
        visualCue: 'Thịt bò tái chuyển màu hồng nhạt mềm mọng, hơi nước thơm nghi ngút bốc lên.',
        caution: 'Nước dùng phải đang sôi 100°C lúc chan thì thịt bò tái mới chín tới mềm ngọt và không bị tanh.'
      }
    ],
    servingGuide: 'Thưởng thức ngay khi nóng hổi cùng chanh tươi, ớt lát, giấm tỏi và quẩy nóng. Nước phở chuẩn vị Hà Nội trong veo, ít dầu mỡ, thơm nhẹ thảo mộc.'
  },

  bun_cha_ha_noi: {
    prepChecklist: [
      'Thịt ba chỉ heo (250g): Chọn miếng có cả da mỏng, mỡ và nạc xen kẽ; cạo sạch lông, rửa nước muối loãng, thấm thật khô rồi thái lát bản vừa dày khoảng 4–5mm.',
      'Thịt nạc vai xay (200g): Nên chọn vai đầu giòn có khoảng 20–30% mỡ để viên chả băm khi nướng mềm mọng, không bị khô xác.',
      'Hành tím (30g) và tỏi (15g): Băm thật nhuyễn rồi vắt lấy nước cốt ướp thịt (hoặc lọc bỏ xác to) để khi nướng thịt không bị cháy đen.',
      'Đu đủ xanh & cà rốt: Gọt vỏ, rửa sạch nhựa, bào hoặc thái lát mỏng 2mm, tỉa hoa đẹp mắt.',
      'Rau sống (xà lách, tía tô, kinh giới, húng lủi, mùi): Nhặt sạch, ngâm nước muối loãng 10 phút rồi vẩy thật ráo.'
    ],
    steps: [
      {
        phase: 'Ướp thịt',
        title: 'Ướp riêng chả miếng và chả băm thấm vị đậm đà',
        heat: 'Không dùng lửa',
        durationMin: 30,
        actions: [
          'Pha hỗn hợp gia vị ướp gồm: 2,5 thìa canh nước mắm ngon, 1 thìa canh dầu hào, 1,5 thìa canh mật ong (hoặc đường nâu), 1 thìa cà phê nước màu (nước hàng), 1 thìa cà phê tiêu đen xay, 1 thìa canh dầu ăn và nước cốt hành tỏi băm.',
          'Chia đôi sốt ướp: 1 nửa bóp đều với thịt ba chỉ thái miếng, 1 nửa trộn thật kỹ với thịt vai xay đến khi thịt dẻo dính.',
          'Bọc kín hai tô thịt, ướp trong ngăn mát tủ lạnh tối thiểu 30–45 phút (ướp qua đêm càng ngon). Sau khi ướp, thoa chút dầu lên tay rồi nặn chả băm thành các miếng tròn dẹt đường kính 4cm, dày 1cm.'
        ],
        visualCue: 'Miếng thịt có màu nâu cánh gián nhẹ, bóng mượt và tỏa mùi thơm nước mắm hành tỏi.',
        caution: 'Không cho quá nhiều đường cát trắng vì dễ cháy khét bên ngoài khi bên trong thịt chưa chín.'
      },
      {
        phase: 'Làm dưa góp',
        title: 'Muối xổi dưa góp đu đủ cà rốt giòn sần sật',
        heat: 'Không dùng lửa',
        durationMin: 15,
        actions: [
          'Trộn đu đủ xanh và cà rốt thái mỏng với 1/2 thìa cà phê muối hạt, để yên 10 phút cho ra nước hăng.',
          'Rửa lại nhanh bằng nước đun sôi để nguội rồi vắt nhẹ cho ráo nước (không vắt nát).',
          'Trộn đều với 1,5 thìa canh đường, 1,5 thìa canh giấm gạo và chút tỏi ớt băm, để thấm 15 phút.'
        ],
        visualCue: 'Miếng đu đủ và cà rốt hơi trong, cắn vào giòn rụm, vị chua ngọt dịu nhẹ.',
        caution: 'Chỉ cho dưa góp vào bát nước chấm ngay trước khi ăn để giữ độ giòn.'
      },
      {
        phase: 'Nướng chả',
        title: 'Nướng chả miếng và chả băm xém cạnh thơm phức',
        heat: 'Nướng 185°C / Than hoa',
        durationMin: 18,
        actions: [
          'Nếu nướng nồi chiên không dầu: Làm nóng nồi trước ở 185°C trong 3 phút. Xếp thịt dàn đều 1 lớp (không chồng lên nhau), nướng mặt 1 trong 9 phút.',
          'Mở nồi, lật mặt từng miếng chả, dùng chổi phết thêm phần nước ướp còn dư lên mặt thịt rồi nướng tiếp 7–9 phút nữa.',
          'Nếu muốn thơm mùi khói như hàng than hoa: Tăng 200°C nướng thêm 2 phút cuối để viền mỡ xém vàng óng.'
        ],
        visualCue: 'Chả vàng nâu cánh gián, viền mỡ cháy cạnh xém nhẹ, bên trong vẫn mọng nước mềm ngọt.',
        caution: 'Đừng xếp thịt quá dày chồng chất khiến thịt bị hấp nước thay vì nướng xém.'
      },
      {
        phase: 'Pha nước chấm',
        title: 'Đun nước chấm chua ngọt ấm nóng chuẩn tỷ lệ vàng',
        heat: 'Lửa nhỏ',
        durationMin: 5,
        actions: [
          'Hòa tan vào nồi nhỏ theo tỷ lệ chuẩn: 4 thìa canh nước mắm ngon : 4 thìa canh đường : 3,5 thìa canh giấm gạo : 16 thìa canh nước lọc (~240ml).',
          'Bật lửa nhỏ đun ấm nóng khoảng 60–70°C cho đường tan hoàn toàn (không cần đun sôi sùng sục làm bay mùi thơm mắm).',
          'Nêm nếm lại cho đạt vị chua ngọt nhẹ nhàng, vừa miệng để có thể húp được nước chấm.'
        ],
        visualCue: 'Nước chấm màu vàng hổ phách trong đẹp, bốc hơi ấm, vị ngọt dịu xen chua thanh.',
        caution: 'Tỏi ớt băm chỉ thả vào sau khi tắt bếp và nước chấm hơi nguội bớt để tỏi ớt nổi đẹp trên mặt.'
      },
      {
        phase: 'Hoàn thiện',
        title: 'Trình bày và thưởng thức chuẩn phố cổ',
        heat: 'Không dùng lửa',
        durationMin: 2,
        actions: [
          'Múc nước chấm ấm ra bát tô vừa, thả dưa góp đu đủ cà rốt, tỏi ớt băm và chút tiêu xay.',
          'Gắp chả miếng và chả băm vừa nướng nóng hổi thả thẳng vào bát nước chấm.',
          'Dọn cùng đĩa bún rối trắng và rổ rau sống xanh mát.'
        ],
        visualCue: 'Bát chả nóng nổi mỡ óng nhẹ, hài hòa sắc đỏ của ớt, cam cà rốt và xanh tươi rau sống.',
        caution: 'Nên ăn ngay khi chả và nước chấm còn ấm nóng để cảm nhận rõ độ mềm béo không ngấy.'
      }
    ],
    servingGuide: 'Gắp bún tươi và rau sống (tía tô, kinh giới, xà lách) chấm ngập bát nước mắm chả ấm nóng; cực hợp ăn kèm thêm vài chiếc Nem rán giòn rụm.'
  },

  nem_ran_ha_noi: {
    prepChecklist: [
      'Ngâm mộc nhĩ (15g) và nấm hương (15g) trong nước ấm khoảng 20 phút cho nở mềm; cắt bỏ chân nấm, rửa sạch cát rồi băm nhỏ (không băm quá nát).',
      'Miến dong (35g): Ngâm nước lạnh 10 phút cho mềm vừa (không ngâm nước nóng kẻo nhũn), vớt ráo rồi dùng kéo cắt khúc ngắn 1,5–2cm.',
      'Cà rốt (60g) và giá đỗ (60g): Bào sợi rồi cắt nhỏ, dùng khăn sạch hoặc tay bóp vắt bớt nước để nhân nem luôn khô ráo.',
      'Tôm tươi bóc vỏ rút chỉ băm hạt lựu nhỏ; thịt nạc vai xay nhuyễn có chút mỡ cho nem không bị khô.',
      'Bánh đa nem: Chuẩn bị khăn ẩm hoặc bát nước lọc pha 1 thìa cà phê giấm gạo + 1/2 thìa cà phê đường để phết mềm vỏ bánh.'
    ],
    steps: [
      {
        phase: 'Trộn nhân',
        title: 'Trộn nhân nem khô ráo chuẩn tỉ lệ không bị chảy nước',
        heat: 'Không dùng lửa',
        durationMin: 8,
        actions: [
          'Cho thịt xay, tôm băm, miến cắt khúc, mộc nhĩ, nấm hương, cà rốt, giá đỗ, hành tím băm và hành lá cắt nhỏ vào âu lớn.',
          'Nêm 1 thìa canh nước mắm ngon, 1/2 thìa cà phê hạt nêm và 1 thìa cà phê tiêu đen xay, đảo thật đều.',
          'Ngay trước khi bắt đầu gói mới đập 2 quả trứng gà vào trộn nhẹ vừa kết dính (nếu thấy ướt quá chỉ dùng 1 quả nguyên + 1 lòng đỏ).'
        ],
        visualCue: 'Nhân nem tơi dẻo, kết dính vừa phải và không đọng nước ở đáy âu.',
        caution: 'Không trộn trứng và muối quá sớm trước khi gói vì muối làm rau củ tiết nước khiến vỏ nem bị rách khi chiên.'
      },
      {
        phase: 'Gói nem',
        title: 'Gói nem tròn đều, vừa tay không bị bục khi chiên',
        heat: 'Không dùng lửa',
        durationMin: 15,
        actions: [
          'Trải lá bánh đa nem ra thớt khô, dùng tay thoa đều một lớp thật mỏng nước pha giấm đường lên mặt bánh cho mềm dẻo.',
          'Múc khoảng 1 thìa canh nhân đặt cách mép dưới 3cm, dàn ngang dài khoảng 6cm.',
          'Gấp mép dưới phủ kín nhân, gập gọn hai bên mép vào trong cho thẳng hàng rồi cuộn tròn vừa tay (không cuốn quá chặt kẻo khi chiên nhân nở làm rách vỏ).'
        ],
        visualCue: 'Các cuốn nem dài đều nhau khoảng 7–8cm, hai đầu vuông vắn kín nhân.',
        caution: 'Nếu dùng bánh đa nem quá mỏng, cắt 1/4 lá bánh khác lót ở giữa chỗ đặt nhân để chống rách.'
      },
      {
        phase: 'Chiên lửa 1',
        title: 'Chiên sơ lửa vừa giúp nhân chín đều từ bên trong',
        heat: 'Lửa vừa (160°C)',
        durationMin: 10,
        actions: [
          'Đổ dầu ăn ngập khoảng 1/2 chiều cao cuốn nem vào chảo sâu lòng, đun nóng (nhúng đầu đũa thấy sủi bọt nhẹ là đạt).',
          'Thả từng cuốn nem (đặt mặt mép gấp xuống trước để khóa mép), giữ khoảng cách để nem không dính nhau.',
          'Chiên lửa vừa khoảng 7–8 phút, lật đều tay đến khi vỏ nem se cứng và chuyển màu vàng nhạt thì vớt ra rổ lót giấy thấm dầu để nguội bớt 5 phút.'
        ],
        visualCue: 'Vỏ nem chuyển vàng rơm nhạt, khô ráo, nhân bên trong đã chín khoảng 90%.',
        caution: 'Không chiên lửa quá lớn ở lần 1 vì vỏ sẽ cháy nhanh trong khi thịt bên trong còn sống.'
      },
      {
        phase: 'Chiên lửa 2',
        title: 'Chiên lại lửa lớn tạo lớp vỏ giòn rụm lâu ỉu',
        heat: 'Lửa lớn (185°C)',
        durationMin: 4,
        actions: [
          'Trước khi ăn 5 phút, đun nóng già lại chảo dầu ở lửa vừa lớn.',
          'Thả toàn bộ nem đã chiên sơ vào đảo nhanh tay 2–3 phút đến khi vỏ chuyển màu vàng cánh gián rực rỡ và sủi bọt giòn.',
          'Vớt ra đặt thẳng đứng trên giấy thấm dầu để dầu thừa ráo xuống dưới hoàn toàn.'
        ],
        visualCue: 'Cuốn nem vàng ruộm đồng đều, gõ nhẹ đũa vào nghe tiếng lách tách giòn tan.',
        caution: 'Đặt nem dựng đứng hoặc trải 1 lớp thoáng, không đậy kín nắp khi còn nóng vì hơi nước sẽ làm ỉu vỏ.'
      },
      {
        phase: 'Pha nước chấm',
        title: 'Pha nước mắm tỏi ớt chua ngọt sánh đẹp',
        heat: 'Không dùng lửa',
        durationMin: 3,
        actions: [
          'Khuấy tan hoàn toàn 2 thìa canh đường + 2 thìa canh giấm gạo (hoặc nước cốt chanh) + 6 thìa canh nước ấm.',
          'Rót thêm 2 thìa canh nước mắm ngon khuấy đều, cuối cùng mới thả tỏi băm và ớt băm nhuyễn vào để tỏi ớt nổi đẹp trên bề mặt.',
          'Cắt chéo mỗi cuốn nem làm 2–3 khúc vừa ăn, xếp lên đĩa lót rau xà lách.'
        ],
        visualCue: 'Nước chấm màu vàng cam trong, tỏi ớt nổi đều, vị chua ngọt hài hòa.',
        caution: 'Luôn cho tỏi ớt băm vào sau cùng sau khi đường đã tan hết thì tỏi ớt mới nổi đẹp không chìm đáy.'
      }
    ],
    servingGuide: 'Ăn nóng ngay khi vừa cắt miếng cùng rau sống, bún tươi hoặc cơm trắng. Nem chiên 2 lửa giữ độ giòn rụm suốt hơn 1 giờ.'
  },

  cha_ca_la_vong: {
    prepChecklist: [
      'Cá lăng hoặc cá basa phi lê (350g): Rửa sạch với nước muối pha chút gừng đập dập rồi thấm thật khô bằng giấy bếp; thái miếng vuông cỡ 3x3cm dày 1,5cm.',
      'Riềng tươi (40g) và nghệ tươi (25g): Gọt vỏ, giã nhuyễn hoặc xay nhỏ với 2 thìa canh nước lọc rồi vắt qua rây lấy phần nước cốt (bỏ bã để áp chảo không bị khét).',
      'Rau thì là (100g) và hành lá (100g): Nhặt rửa sạch để thật ráo; đầu hành trắng chẻ đôi dài 5cm, thân lá hành và thì là cắt khúc 4–5cm.',
      'Đậu phộng (50g): Rang chín vàng trên lửa nhỏ, xát vỏ giã dập nhẹ.'
    ],
    steps: [
      {
        phase: 'Ướp cá',
        title: 'Ướp cá lăng thấm đẫm cốt riềng nghệ và mẻ',
        heat: 'Không dùng lửa',
        durationMin: 30,
        actions: [
          'Cho cá vào tô lớn, ướp cùng nước cốt riềng, nước cốt nghệ, 1 thìa canh nước mắm ngon, 1/2 thìa canh mắm tôm (hoặc thêm 1/2 thìa nước mắm nếu không ăn mắm tôm), 1 thìa cà phê đường và 1 thìa canh dầu ăn.',
          'Dùng tay đảo thật nhẹ nhàng cho từng miếng cá áo đều gia vị mà không bị nát thớ thịt.',
          'Bọc kín để ngăn mát 30–45 phút cho cá thấm sâu.'
        ],
        visualCue: 'Từng miếng cá phủ sắc vàng ươm bắt mắt và tỏa mùi thơm nồng của riềng nghệ.',
        caution: 'Không ướp quá mặn vì món này còn chấm kèm mắm tôm hoặc nước mắm chanh ớt.'
      },
      {
        phase: 'Áp chảo cá',
        title: 'Áp chảo cá vàng xém hai mặt khóa ngọt thịt',
        heat: 'Lửa vừa',
        durationMin: 8,
        actions: [
          'Làm nóng chảo chống dính với 3 thìa canh dầu ăn ở lửa vừa.',
          'Xếp từng miếng cá vào áp chảo mỗi mặt khoảng 3–4 phút cho bề mặt xém vàng săn chắc rồi mới nhẹ tay lật mặt kia.',
          'Khi cả hai mặt đều vàng ruộm và cá chín 90%, gắp cá ra đĩa riêng (hoặc đẩy sang một bên chảo lớn).'
        ],
        visualCue: 'Miếng cá săn nguyên khối, mặt ngoài vàng cam cháy cạnh nhẹ, thịt bên trong trắng mọng.',
        caution: 'Đừng đảo lật liên tục khi cá mới cho vào chảo vì thịt cá rất mềm dễ bị vỡ nát.'
      },
      {
        phase: 'Đảo hành thì là',
        title: 'Xào ngập hành hoa và rau thì là thơm lừng tại chảo',
        heat: 'Lửa lớn',
        durationMin: 3,
        actions: [
          'Thêm 1 thìa canh dầu ăn (hoặc mỡ gà càng thơm) vào chảo, trút phần đầu hành trắng chẻ vào đảo thơm 20 giây.',
          'Cho toàn bộ hành lá và rau thì là cắt khúc vào đảo nhanh lửa lớn 30–40 giây cho rau vừa chín tới dậy mùi.',
          'Thả phần cá đã áp chảo vào đảo nhẹ thêm 1 phút cho mỡ nóng và hương thì là quyện đều quanh từng miếng cá rồi tắt bếp.'
        ],
        visualCue: 'Rau thì là và hành hoa vẫn giữ màu xanh mướt bóng mỡ, không bị úa vàng nhũn.',
        caution: 'Cho rau vào đảo nhanh lửa lớn và tắt bếp ngay khi rau vừa tái mềm để giữ trọn hương thơm đặc trưng.'
      },
      {
        phase: 'Pha mắm tôm',
        title: 'Đánh bông mắm tôm chanh ớt chuẩn vị Hà Thành',
        heat: 'Không dùng lửa',
        durationMin: 3,
        actions: [
          'Cho 25ml mắm tôm vào bát nhỏ, thêm 1,5 thìa cà phê đường, nước cốt 1/2–1 quả chanh tươi và 1/2 thìa cà phê rượu trắng (hoặc dầu nóng vừa chiên cá) giúp khử mùi tanh.',
          'Dùng đũa đánh mạnh liên tục 1 phút đến khi mắm tôm sủi bọt trắng mịn bông lên, rắc ớt lát.',
          'Dọn chảo cá nóng ra giữa bàn cùng bún rối, đậu phộng rang và bát mắm tôm bông mịn.'
        ],
        visualCue: 'Bát mắm tôm sủi bọt tím nhạt mịn màng, vị chua ngọt hài hòa dậy mùi thơm.',
        caution: 'Có thể pha thêm chén nước mắm chanh tỏi ớt cho người trong gia đình không quen ăn mắm tôm.'
      }
    ],
    servingGuide: 'Cho ít bún rối vào bát, gắp miếng chả cá vàng ươm cùng nhiều hành thì là nóng hổi, rắc đậu phộng rang giã dập và rưới 1 thìa mắm tôm đánh bông lên trộn đều.'
  },

  suon_xao_chua_ngot: {
    prepChecklist: [
      'Sườn non heo (400g): Chọn dẻ sườn có sụn mềm, thịt dày; chặt miếng dài 3–4cm, rửa sạch với nước muối loãng.',
      'Cà chua (120g): Rửa sạch, khứa chữ thập đáy quả chần nước sôi 30 giây rồi lột vỏ, bỏ hạt và băm thật nhuyễn để sốt sánh đỏ đẹp.',
      'Hành tím (25g) và tỏi (20g): Băm nhỏ để phi thơm. Hành lá cắt nhỏ rắc hoàn thiện.'
    ],
    steps: [
      {
        phase: 'Sơ chế sườn',
        title: 'Chần sạch sườn khử mùi và thấm khô nước',
        heat: 'Lửa lớn',
        durationMin: 6,
        actions: [
          'Cho sườn vào nồi nước lạnh cùng 1/2 thìa cà phê muối và vài lát hành tím đập dập, đun sôi bùng 3 phút.',
          'Vớt sườn ra rửa thật sạch bọt bẩn dưới vòi nước ấm, sau đó dùng giấy bếp thấm thật khô từng miếng sườn.',
          'Ướp sơ sườn với 1/2 thìa cà phê hạt nêm và chút tiêu trong 5 phút.'
        ],
        visualCue: 'Miếng sườn sạch trắng, ráo khô hoàn toàn để khi chiên không bị bắn dầu.',
        caution: 'Nếu thích sườn thật mềm cho trẻ nhỏ, có thể luộc nhỏ lửa 10 phút rồi vớt ráo thay vì chỉ chần 3 phút.'
      },
      {
        phase: 'Chiên sườn',
        title: 'Chiên nhanh sườn xém vàng cạnh để khóa độ ngọt',
        heat: 'Lửa vừa lớn',
        durationMin: 7,
        actions: [
          'Đun nóng chảo với 3–4 thìa canh dầu ăn, thả sườn vào dàn đều 1 lớp.',
          'Chiên lửa vừa lớn khoảng 5–6 phút, lật đều các mặt đến khi lớp thịt bên ngoài xém vàng cạnh thì gắp sườn ra đĩa.',
          'Chắt bỏ bớt dầu thừa trong chảo, chỉ chừa lại khoảng 1,5 thìa canh dầu để làm sốt.'
        ],
        visualCue: 'Bề mặt sườn chuyển màu vàng nâu nhạt, viền mỡ hơi xém giòn thơm.',
        caution: 'Không chiên quá lâu ở lửa nhỏ sẽ làm thịt sườn bị mất nước và khô cứng.'
      },
      {
        phase: 'Pha sốt',
        title: 'Pha bát sốt chua ngọt tỷ lệ chuẩn dễ nhớ',
        heat: 'Không dùng lửa',
        durationMin: 2,
        actions: [
          'Hòa tan vào bát con: 2 thìa canh nước mắm ngon, 2,5 thìa canh đường cát, 2 thìa canh giấm gạo (hoặc nước cốt me/chanh) và 5 thìa canh nước lọc.',
          'Khuấy đều tay đến khi đường tan hết; nếm thử sẽ thấy vị chua ngọt đậm rõ.'
        ],
        visualCue: 'Hỗn hợp sốt trong, tan hết đường, cân bằng vị chua – ngọt – mặn.',
        caution: 'Nếu dùng giấm táo hoặc chanh tươi có độ chua cao, bắt đầu từ 1,5 thìa canh rồi điều chỉnh thêm.'
      },
      {
        phase: 'Rim sườn',
        title: 'Xào sốt cà chua và rim sườn sánh bóng',
        heat: 'Lửa nhỏ → Lửa vừa',
        durationMin: 15,
        actions: [
          'Phi thơm hành tỏi băm trong chảo, trút cà chua băm nhuyễn vào đảo 2–3 phút với nhúm muối nhỏ cho cà chua mềm thành sốt đỏ mịn.',
          'Đổ sườn đã chiên và bát nước sốt chua ngọt vào đảo đều, đun sôi rồi hạ lửa nhỏ, đậy nắp rim 10–12 phút cho sườn mềm róc xương và thấm sâu.',
          'Mở nắp tăng lên lửa vừa, đảo đều tay thêm 2–3 phút cho nước sốt keo sánh lại bám bóng mượt quanh từng miếng sườn. Tắt bếp, rắc hành lá và tiêu xay.'
        ],
        visualCue: 'Miếng sườn áo lớp sốt đỏ cam óng ánh, mềm róc xương, mùi chua ngọt thơm lừng.',
        caution: 'Trong 2 phút cuối đảo liên tục vì sốt có đường rất dễ bị xém cháy đáy chảo.'
      }
    ],
    servingGuide: 'Dọn nóng ăn kèm cơm trắng dẻo và bát canh rau thanh mát (như canh bí đao hoặc canh cải). Rưới thêm chút sốt sườn lên cơm cực kỳ đưa cơm.'
  },

  ga_rang_gung: {
    prepChecklist: [
      'Thịt gà ta (450g, ưu tiên phần đùi/má đùi hoặc cánh): Chà sát muối hạt và vài lát gừng đập dập để khử mùi tanh, rửa sạch, để thật ráo rồi chặt miếng vuông 3–4cm.',
      'Gừng tươi (50g): Rửa sạch vỏ (giữ vỏ non sẽ thơm hơn), thái lát mỏng rồi cắt sợi chỉ mảnh. Chia làm 2 phần: 1 nửa để ướp và phi, 1 nửa giữ tươi cho vào cuối.',
      'Lá chanh tươi (10g): Rửa sạch, gập chồng lên nhau rồi thái chỉ thật mảnh.',
      'Hành tím (25g): Băm nhỏ.'
    ],
    steps: [
      {
        phase: 'Ướp thịt gà',
        title: 'Ướp gà thấm mắm cốt và hương gừng',
        heat: 'Không dùng lửa',
        durationMin: 20,
        actions: [
          'Cho gà vào tô, ướp với 1 nửa gừng sợi, 1 nửa hành tím băm, 1,5 thìa canh nước mắm ngon, 1 thìa cà phê muối/hạt nêm, 1/2 thìa canh đường và 1/2 thìa cà phê tiêu xay.',
          'Trộn đều và để thấm tối thiểu 15–20 phút.'
        ],
        visualCue: 'Miếng gà săn ráo, bám đều sợi gừng và thơm nhẹ mùi nước mắm.',
        caution: 'Ướp muối mắm vừa tay vì khi rang cạn nước vị mặn sẽ đậm lên thêm.'
      },
      {
        phase: 'Thắng màu & đảo săn',
        title: 'Thắng nhẹ nước màu cánh gián và đảo săn thịt gà',
        heat: 'Lửa vừa lớn',
        durationMin: 7,
        actions: [
          'Bắc chảo với 1,5 thìa canh dầu ăn và 1 thìa canh đường ở lửa nhỏ, đun không khuấy đến khi đường tan chuyển màu vàng hổ phách (cánh gián nhạt) thì trút hành tím còn lại vào phi nhanh 10 giây.',
          'Đổ ngay thịt gà đã ướp vào đảo nhanh tay trên lửa lớn 4–5 phút cho miếng gà săn chắc bề mặt, da gà hơi xém vàng và tươm bớt mỡ.'
        ],
        visualCue: 'Thịt gà lên màu vàng nâu óng đẹp, săn chắc không bị ra nhiều nước trắng.',
        caution: 'Đừng để đường chuyển nâu đen trước khi cho gà vào kẻo món gà có vị khét đắng.'
      },
      {
        phase: 'Rang thấm vị',
        title: 'Rim nhỏ lửa cho thịt gà chín mềm ngọt từ bên trong',
        heat: 'Lửa nhỏ vừa',
        durationMin: 15,
        actions: [
          'Rót thêm khoảng 60ml nước nóng (1/3 bát con) vào chảo gà, đảo đều rồi đậy vung rim lửa nhỏ trong 12–15 phút (giữa chừng mở vung đảo 1–2 lần).',
          'Nếm thử nước kho, điều chỉnh thêm chút nước mắm (khoảng 1 thìa canh) nếu thích đậm đà đưa cơm.'
        ],
        visualCue: 'Thịt gà chín tới mềm chắc không còn đỏ xương, nước kho rút cạn dần còn sệt bóng.',
        caution: 'Dùng nước nóng thay vì nước lạnh khi châm thêm để thịt gà không bị co cứng hay tanh.'
      },
      {
        phase: 'Hoàn thiện',
        title: 'Cho phần gừng tươi còn lại và rắc lá chanh thơm lừng',
        heat: 'Lửa vừa',
        durationMin: 3,
        actions: [
          'Khi nước trong chảo đã cạn sệt bám bóng quanh miếng gà, trút nốt nửa gừng thái sợi tươi còn lại vào đảo đều 2 phút cho gừng hơi giòn cay dậy mùi.',
          'Tắt bếp, rắc tiêu đen xay và lá chanh thái chỉ lên trên, đảo nhẹ 1 vòng rồi gắp ra đĩa.'
        ],
        visualCue: 'Từng miếng gà vàng óng bóng mỡ, xen lẫn sợi gừng thơm cay và lá chanh xanh tươi.',
        caution: 'Chỉ rắc lá chanh sau khi đã tắt bếp để lá chanh giữ màu xanh và không bị đắng.'
      }
    ],
    servingGuide: 'Món mặn tuyệt hảo ăn với cơm trắng nóng hổi, đặc biệt ngon vào ngày mưa se lạnh, kết hợp cùng rau muống luộc dầm sấu hoặc canh cải.'
  },

  dau_phu_sot_ca_chua: {
    prepChecklist: [
      'Đậu phụ trắng (300g): Chọn bìa đậu mơ mềm mịn còn ấm càng ngon; rửa nhẹ, dùng giấy bếp thấm thật khô rồi cắt miếng vuông dày khoảng 1,5–2cm.',
      'Cà chua (220g, chọn quả chín đỏ mọng): Rửa sạch, bổ đôi bỏ hạt (giúp sốt mịn không lợn cợn) rồi thái hạt lựu nhỏ.',
      'Hành tím (20g) băm nhỏ; hành lá (30g) tách riêng phần đầu trắng băm nhỏ và lá xanh cắt khúc 1cm.'
    ],
    steps: [
      {
        phase: 'Chiên đậu',
        title: 'Rán đậu phụ vàng giòn vỏ ngoài, mềm mịn bên trong',
        heat: 'Lửa vừa lớn',
        durationMin: 7,
        actions: [
          'Làm nóng chảo chống dính với 4 thìa canh dầu ăn. Mẹo chống dính: rắc nhúm muối tinh thật nhỏ vào chảo dầu nóng trước khi thả đậu.',
          'Xếp từng miếng đậu đã thấm khô vào rán lửa vừa lớn 3 phút mỗi mặt cho lớp vỏ ngoài phồng vàng đều, không rán quá khô cứng.',
          'Gắp đậu ra đĩa lót giấy thấm dầu; dùng đầu đũa hoặc tăm xăm nhẹ 2–3 lỗ lên mỗi miếng đậu (hoặc rạch nhẹ 1 đường nhỏ) để sốt thấm sâu vào ruột.'
        ],
        visualCue: 'Miếng đậu vàng ươm phồng nhẹ, vỏ giòn mỏng nhưng ấn vào vẫn mềm đàn hồi.',
        caution: 'Chỉ lật đậu khi mặt dưới đã vàng cứng để miếng đậu không bị sát chảo và vỡ nát.'
      },
      {
        phase: 'Xào sốt cà chua',
        title: 'Xào nhuyễn sốt cà chua sánh đỏ bắt mắt',
        heat: 'Lửa vừa',
        durationMin: 6,
        actions: [
          'Chắt bớt dầu thừa, chừa 1,5 thìa canh dầu trong chảo. Phi thơm hành tím và đầu hành trắng băm.',
          'Trút toàn bộ cà chua cắt nhỏ vào xào cùng 1/2 thìa cà phê muối (muối giúp cà chua nhanh tiết nước và mềm nhuyễn).',
          'Dùng muôi dầm nhẹ cà chua trên lửa vừa 3–4 phút đến khi thành hỗn hợp sốt sệt màu đỏ cam đẹp, sau đó đổ thêm 100ml nước nóng vào khuấy đều.'
        ],
        visualCue: 'Sốt cà chua nhuyễn mịn, lên màu đỏ cam óng ánh không còn mảng sống cứng.',
        caution: 'Nên dùng cà chua chín cây đỏ mọng; nếu cà chua quá chua hãy thêm 1 thìa cà phê đường để cân bằng vị.'
      },
      {
        phase: 'Om đậu thấm sốt',
        title: 'Om đậu lửa nhỏ cho sốt thấm đẫm vào ruột đậu',
        heat: 'Lửa nhỏ',
        durationMin: 7,
        actions: [
          'Nêm vào chảo sốt 1,5 thìa canh nước mắm ngon, 1 thìa cà phê đường và chút hạt nêm.',
          'Xếp đậu rán vào chảo sốt, đậy vung om nhỏ lửa trong 6–7 phút; giữa chừng trở nhẹ mặt đậu 1 lần để cả hai mặt thấm đều sốt.'
        ],
        visualCue: 'Miếng đậu căng mọng nước sốt, phần sốt rút lại sền sệt vừa chấm rau sống.',
        caution: 'Đảo nhẹ tay bằng muôi phẳng để không làm vỡ những miếng đậu mềm.'
      },
      {
        phase: 'Hoàn thiện',
        title: 'Rắc thật nhiều hành lá và tiêu đen thơm phức',
        heat: 'Lửa nhỏ',
        durationMin: 1,
        actions: [
          'Khi nước sốt đã sệt bám đều quanh đậu, rắc toàn bộ hành lá xanh cắt nhỏ và chút tiêu đen xay lên trên.',
          'Đảo nhẹ 15 giây cho hành vừa chín xanh thơm rồi tắt bếp, bày ra đĩa sâu lòng.'
        ],
        visualCue: 'Sắc đỏ cam của sốt nổi bật cùng màu vàng của đậu và xanh mướt của hành lá.',
        caution: 'Ăn nóng sẽ ngon nhất vì lúc đó vỏ đậu mềm mượt quyện sốt cà chua thơm béo.'
      }
    ],
    servingGuide: 'Rất đưa cơm trắng, đặc biệt hợp rưới sốt cà chua lên cơm hoặc ăn kèm dưa cải muối chua và canh rau cải.'
  },

  rau_muong_xao_toi: {
    prepChecklist: [
      'Rau muống (400g): Nhặt bỏ bớt lá già và phần gốc cứng, ngắt khúc vừa ăn dài 6–7cm. Rửa sạch 3 lần nước rồi để ráo.',
      'Tỏi củ (35g, khoảng 1 củ lớn): Bóc vỏ, đập dập rồi băm thô (không băm quá nhuyễn kẻo dễ cháy). Chia thành 2 phần bằng nhau: 1 nửa phi trước, 1 nửa cho vào sau cùng.',
      'Chuẩn bị sẵn 1 âu nước lạnh (có vài viên đá càng tốt) ngay cạnh bếp để sốc nhiệt rau giữ màu xanh ngọc.'
    ],
    steps: [
      {
        phase: 'Chần rau',
        title: 'Chần nhanh rau muống và sốc nhiệt giữ màu xanh mướt',
        heat: 'Lửa lớn nhất',
        durationMin: 3,
        actions: [
          'Đun sôi sùng sục nồi nước lớn (~1,5 lít) có pha 1/2 thìa cà phê muối và 1 thìa cà phê dầu ăn.',
          'Thả rau muống vào nhấn ngập nước, chần nhanh đúng 40–50 giây (khi cọng rau vừa chuyển xanh đậm) thì vớt ra ngay.',
          'Thả ngay rau vào âu nước lạnh ngâm 30 giây cho nguội hẳn rồi vớt ra rổ vẩy thật ráo nước.'
        ],
        visualCue: 'Cọng rau muống xanh bóng rực rỡ, bẻ thử thấy vẫn giòn rụm chứ chưa chín mềm nhũn.',
        caution: 'Không chần quá 1 phút vì rau sẽ chín quá đà, lúc xào dễ bị dai hoặc thâm đen.'
      },
      {
        phase: 'Xào lửa lớn',
        title: 'Phi thơm tỏi và xào rau nhanh tay trên lửa lớn',
        heat: 'Lửa lớn nhất',
        durationMin: 3,
        actions: [
          'Làm nóng chảo rộng lòng với 2 thìa canh dầu ăn ở lửa lớn, cho nửa phần tỏi đập dập vào phi 15 giây vừa vàng thơm.',
          'Trút toàn bộ rau muống đã vẩy ráo vào đảo nhanh và liên tục trên lửa lớn trong 1 phút.',
          'Rưới đều 1 thìa canh dầu hào và 1/2 thìa canh nước mắm dọc theo thành chảo (giúp gia vị bốc mùi thơm chảo nóng), đảo đều thêm 45 giây.'
        ],
        visualCue: 'Rau bóng dầu xanh ngọc, tiếng xào xèo xèo khô ráo không đọng nhiều nước trong chảo.',
        caution: 'Xào rau bắt buộc phải mở lửa lớn nhất và không đậy vung thì rau mới giòn xanh.'
      },
      {
        phase: 'Hoàn thiện',
        title: 'Thêm tỏi tươi dậy mùi nồng và tắt bếp ngay',
        heat: 'Lửa lớn',
        durationMin: 1,
        actions: [
          'Thả nốt nửa phần tỏi đập dập tươi còn lại vào chảo, đảo đều tay 20 giây cho mùi tỏi tươi quyện cùng mùi tỏi phi.',
          'Tắt bếp, gắp ngay rau ra đĩa thoáng (có thể vắt thêm vài giọt chanh nếu thích vị thanh).'
        ],
        visualCue: 'Đĩa rau muống xanh bóng, cọng giòn sần sật thơm nức mùi tỏi phi lẫn tỏi tươi.',
        caution: 'Gắp rau ra đĩa ngay sau khi tắt bếp, đừng để om lâu trên chảo nóng làm rau bị sẫm màu.'
      }
    ],
    servingGuide: 'Món rau hoàn hảo đi kèm các món kho đậm vị như Thịt kho tàu, Cá kho tộ hoặc Sườn xào chua ngọt.'
  },

  canh_ngao_nau_chua: {
    prepChecklist: [
      'Ngao tươi (500g): Chọn con vỏ kín, nặng tay; rửa sạch lớp bùn ngoài vỏ rồi ngâm ngập trong chậu nước vo gạo (hoặc nước muối loãng) thả thêm 2 quả ớt cắt lát trong 1–2 tiếng để ngao nhả hết cát. Sau đó chà rửa sạch lại 2 lần nước.',
      'Cà chua (150g): Rửa sạch, bổ múi cau (chia làm 2 phần: 1 nửa xào lấy màu đỏ đẹp, 1 nửa thả sau giữ nguyên miếng).',
      'Dứa chín tới (100g): Gọt mắt sạch, thái miếng rẻ quạt mỏng khoảng 4–5mm cho nhanh ra vị chua ngọt.',
      'Gừng (10g) thái lát đập dập; hành tím (15g) thái lát mỏng; hành lá & thì là (hoặc rau răm) rửa sạch thái nhỏ khúc 1–2cm.'
    ],
    steps: [
      {
        phase: 'Luộc & lọc nước ngao',
        title: 'Luộc ngao vừa hé miệng và gạn nước luộc trong sạch cát',
        heat: 'Lửa vừa → Lửa lớn',
        durationMin: 8,
        actions: [
          'Đặt nồi lên bếp với 850ml nước lạnh (~3,5 bát con), cho vài lát gừng đập dập và 1/3 thìa cà phê muối rồi thả ngao đã rửa sạch vào.',
          'Đậy nắp đun lửa vừa. Khi nước bắt đầu sôi bùng (khoảng 4–5 phút), mở nắp đảo nhẹ 1 lượt từ dưới lên để ngao chín đều.',
          'Ngay khi thấy hầu hết con ngao vừa mở hé miệng thì tắt bếp lập tức, đổ ngao qua rổ có hứng tô lớn bên dưới để giữ lại toàn bộ nước luộc.',
          'Để yên tô nước luộc 3–5 phút cho cặn cát lắng xuống đáy, sau đó gạn từ từ phần nước trong sang tô khác (bỏ khoảng 2–3 thìa nước đục có cát ở đáy). Nhặt phần thịt ngao riêng ra bát.'
        ],
        visualCue: 'Thịt ngao căng mọng màu trắng ngà, nước luộc đục nhẹ màu sữa tự nhiên thơm mùi gừng ngọt thanh.',
        caution: 'Không đun ngao lâu sau khi mở vỏ kẻo thịt ngao teo quắt lại, dai và mất ngọt; nhớ bước gạn lắng cát để canh không bị sạn.'
      },
      {
        phase: 'Xào tạo vị',
        title: 'Phi hành xào cà chua dứa và xào sơ thịt ngao thấm mắm',
        heat: 'Lửa vừa',
        durationMin: 4,
        actions: [
          'Bắc nồi sạch lên bếp, cho 1 thìa canh dầu ăn phi thơm hành tím thái lát.',
          'Cho 1 nửa cà chua và toàn bộ dứa vào đảo 2 phút cùng nhúm muối nhỏ để cà chua mềm ra màu đỏ cam đẹp và dứa tiết nước chua ngọt.',
          'Tiếp theo cho thịt ngao vào đảo nhanh tay 30 giây cùng 1 thìa canh nước mắm ngon cho thịt ngao đậm vị, rồi múc riêng thịt ngao ra bát con (để tránh nấu lâu ngao bị dai).'
        ],
        visualCue: 'Cà chua mềm sánh màu cam đỏ đẹp mắt, thịt ngao săn thơm mùi hành phi và nước mắm.',
        caution: 'Chỉ đảo thịt ngao nhanh trong 30 giây trên lửa vừa rồi vớt ra ngay.'
      },
      {
        phase: 'Nấu nước canh',
        title: 'Nấu sôi nước luộc ngao hòa quyện vị chua thanh',
        heat: 'Lửa vừa',
        durationMin: 6,
        actions: [
          'Đổ từ từ phần nước luộc ngao đã gạn trong vào nồi cà chua dứa, đun sôi khoảng 5 phút cho vị ngọt ngao và vị chua của dứa cà chua hòa quyện.',
          'Thả nốt nửa cà chua bổ múi cau còn lại vào nấu thêm 2 phút cho miếng cà chua chín mềm mà vẫn giữ dáng đẹp.',
          'Nếm thử nước canh: nêm thêm chút muối/hạt nêm và 1/2 thìa canh nước mắm nếu cần (nếu thích chua hơn có thể thêm 1–2 quả sấu hoặc chút nước cốt me).'
        ],
        visualCue: 'Nước canh trong dịu có ánh đỏ cam nhẹ từ cà chua, vị ngọt lịm ở hậu vị và chua thanh giải nhiệt.',
        caution: 'Nước luộc ngao vốn đã có vị mặn nhẹ tự nhiên của biển, nên nếm thử trước khi thêm muối.'
      },
      {
        phase: 'Hoàn thiện',
        title: 'Trút thịt ngao trở lại nồi và thêm hành thì là',
        heat: 'Tắt bếp',
        durationMin: 1,
        actions: [
          'Trút bát thịt ngao đã xào thơm vào nồi canh vừa sôi lăn tăn, khuấy nhẹ 1 vòng rồi tắt bếp ngay.',
          'Rắc hành lá và rau thì là (hoặc rau răm) cắt nhỏ lên trên, đậy hờ 10 giây cho dậy hương rồi múc ra tô lớn.'
        ],
        visualCue: 'Tô canh nóng bốc khói, miếng cà chua đỏ, dứa vàng, rau xanh và thịt ngao căng mọng nổi bật.',
        caution: 'Không đun sôi lại sau khi đã thả thịt ngao và rau thơm để ngao mềm ngọt và rau giữ màu xanh.'
      }
    ],
    servingGuide: 'Món canh giải nhiệt tuyệt vời cho bữa cơm trưa hè, rất hợp ăn kèm đậu phụ sốt cà chua, thịt rang cháy cạnh hoặc cà pháo muối giòn.'
  },

  trung_duc_thit: {
    prepChecklist: [
      'Thịt nạc vai xay (150g): Chọn thịt có chút mỡ xen để miếng trứng mềm béo không khô.',
      'Trứng gà (4 quả): Đập ra bát lớn, kiểm tra trứng tươi.',
      'Hành tím (20g) băm nhỏ; hành lá (25g) rửa sạch cắt nhỏ.'
    ],
    steps: [
      {
        phase: 'Xào thịt băm',
        title: 'Xào chín thơm thịt băm trước để trứng không bị tanh hay ra nước',
        heat: 'Lửa vừa',
        durationMin: 4,
        actions: [
          'Làm nóng chảo với 1 thìa cà phê dầu ăn, phi thơm hành tím băm.',
          'Cho thịt xay vào đảo tơi trên lửa vừa với 1/2 thìa canh nước mắm và 1/2 thìa cà phê tiêu xay trong 3 phút đến khi thịt chín săn thơm thì trút ra bát để nguội bớt 1 phút.'
        ],
        visualCue: 'Thịt băm tơi nhỏ, ráo nước, tỏa mùi thơm hành phi và tiêu.',
        caution: 'Nếu trộn thịt sống trực tiếp vào trứng, khi chiên thịt rất dễ tiết nước làm trứng bị nát và lâu chín lõi.'
      },
      {
        phase: 'Đánh trứng',
        title: 'Đánh đều hỗn hợp trứng, thịt xào và hành lá',
        heat: 'Không dùng lửa',
        durationMin: 2,
        actions: [
          'Thêm 1 thìa cà phê nước mắm, chút tiêu xay và 1 thìa canh nước lọc (bí quyết giúp trứng chiên xốp mềm không khô) vào bát trứng, đánh tan bông nhẹ.',
          'Cho toàn bộ thịt băm đã xào và hành lá cắt nhỏ vào khuấy đều.'
        ],
        visualCue: 'Hỗn hợp trứng vàng đều, sủi bọt nhẹ, thịt và hành phân bố đều.',
        caution: 'Không nêm quá nhiều muối mắm vì thịt băm đã được nêm sẵn.'
      },
      {
        phase: 'Chiên trứng',
        title: 'Chiên lửa nhỏ đậy vung cho trứng chín xốp vàng hai mặt',
        heat: 'Lửa nhỏ',
        durationMin: 6,
        actions: [
          'Làm nóng chảo chống dính với 1,5 thìa canh dầu ăn, tráng đều mặt chảo rồi đổ hỗn hợp trứng thịt vào, dàn đều thịt khắp mặt chảo.',
          'Hạ lửa nhỏ, đậy nắp chảo khoảng 3–4 phút cho mặt dưới vàng ruộm và phần mặt trên se lại 85%.',
          'Dùng đĩa phẳng úp lên mặt chảo lật gọn miếng trứng (hoặc chia làm 2 phần lật dễ hơn), chiên mặt còn lại thêm 2 phút rồi tắt bếp.'
        ],
        visualCue: 'Bánh trứng đúc dày xốp, hai mặt vàng ruộm thơm nức, không bị cháy đen.',
        caution: 'Giữ lửa nhỏ trong suốt quá trình chiên để mặt dưới không cháy trong khi lõi trứng chưa đông.'
      },
      {
        phase: 'Trình bày',
        title: 'Cắt miếng tam giác đẹp mắt',
        heat: 'Không dùng lửa',
        durationMin: 1,
        actions: [
          'Trượt bánh trứng ra thớt sạch, dùng dao sắc cắt thành 6–8 miếng tam giác đều đẹp như bánh pizza rồi xếp lên đĩa.'
        ],
        visualCue: 'Miếng trứng cắt gọn không vỡ, lộ rõ lớp thịt băm và hành xanh xen kẽ bên trong.',
        caution: 'Ăn nóng ngay khi vừa chiên để cảm nhận độ xốp thơm.'
      }
    ],
    servingGuide: 'Chấm kèm nước mắm tiêu hoặc tương ớt, ăn với cơm trắng nóng và canh rau ngót / canh bí đao là tròn vị bữa cơm 15 phút.'
  },

  bun_bo_hue: {
    prepChecklist: [
      'Xương ống heo (450g) & bắp bò (250g): Ngâm nước muối 20 phút, dùng dây lạt buộc chặt bắp bò để khi luộc chín thái khoanh tròn đẹp không vỡ.',
      'Sả cây (100g): Chọn 4–5 cây đập dập bó gọn thả nồi nước dùng; phần gốc trắng còn lại (khoảng 30g) băm thật nhuyễn để phi sa tế.',
      'Mắm ruốc Huế (25g): Cho vào bát cùng 150ml nước lạnh, khuấy tan hoàn toàn rồi để yên 15 phút cho cát lắng đáy.',
      'Rau ăn kèm: Bắp chuối bào ngâm nước chanh loãng cho trắng giòn, giá đỗ, rau thơm, hành tây thái mỏng, hành lá cắt nhỏ.'
    ],
    steps: [
      {
        phase: 'Chần & ninh xương',
        title: 'Chần sạch xương, luộc bắp bò mềm thơm hương sả dứa',
        heat: 'Lửa lớn → Lửa nhỏ',
        durationMin: 65,
        actions: [
          'Chần xương ống heo và bắp bò trong nước sôi 5 phút rồi vớt ra rửa thật sạch bọt bẩn.',
          'Đặt nồi lớn với 2,2 lít nước lạnh, cho xương heo, bắp bò, bó sả đập dập, 1/2 củ hành tây và 80g dứa cắt miếng vào đun sôi.',
          'Hớt sạch bọt rồi hạ lửa nhỏ liu riu hầm 55–60 phút. Khi xiên đũa qua bắp bò thấy mềm vừa thì vớt bắp bò ngâm nước nguội 5 phút rồi thái lát mỏng.'
        ],
        visualCue: 'Nước dùng ngọt thanh thơm nhẹ mùi sả dứa, thịt bắp bò chín mềm còn độ giòn gân.',
        caution: 'Không ninh bắp bò quá nhừ vì khi thái sẽ bị nát vụn.'
      },
      {
        phase: 'Lọc mắm ruốc',
        title: 'Gạn nước trong mắm ruốc Huế chuẩn không sạn',
        heat: 'Không dùng lửa',
        durationMin: 3,
        actions: [
          'Nhẹ nhàng rót phần nước trong phía trên bát mắm ruốc đã lắng sang bát khác, bỏ hoàn toàn lớp cặn đen dưới đáy.',
          'Có thể đun sôi riêng phần nước mắm ruốc này 2 phút hớt bọt trước khi đổ vào nồi lớn để nước bún bò thơm dịu và trong hơn.'
        ],
        visualCue: 'Nước mắm ruốc màu nâu nhạt trong, dậy mùi thơm đặc trưng của cố đô Huế.',
        caution: 'Tuyệt đối không múc cả phần bã mắm ruốc đổ thẳng vào nồi nước dùng.'
      },
      {
        phase: 'Làm sa tế màu',
        title: 'Xào sa tế sả ớt dầu điều tạo lớp váng đỏ cam quyến rũ',
        heat: 'Lửa nhỏ',
        durationMin: 5,
        actions: [
          'Đun nóng 30ml dầu ăn (có màu điều càng đẹp) trên chảo nhỏ, cho sả băm nhuyễn vào phi thơm vàng nhẹ.',
          'Thêm ớt băm và 1/2 thìa cà phê đường đảo đều 1 phút rồi tắt bếp. Chia làm 2: 1 nửa đổ tạo màu cho nồi nước dùng, 1 nửa múc ra chén ăn kèm tùy độ cay.'
        ],
        visualCue: 'Hỗn hợp sa tế đỏ cam óng ánh, thơm nức mùi sả phi không bị cháy đắng.',
        caution: 'Giữ lửa nhỏ khi phi sả ớt để không bị sặc và cháy khét.'
      },
      {
        phase: 'Nêm nước dùng',
        title: 'Hoàn chỉnh nồi nước dùng Bún Bò Huế đậm đà',
        heat: 'Lửa nhỏ',
        durationMin: 10,
        actions: [
          'Đổ nước mắm ruốc trong và nửa phần sa tế sả ớt vào nồi nước ninh xương.',
          'Nêm 20g đường phèn, 12g muối/hạt nêm và 20ml nước mắm ngon, đun sôi lăn tăn thêm 10 phút rồi nếm lại cho đậm đà tròn vị cay nhẹ.'
        ],
        visualCue: 'Nước dùng có lớp váng đỏ cam mỏng hấp dẫn, dậy mùi sả và mắm ruốc đặc trưng.',
        caution: 'Cân bằng vị ngọt dịu từ đường phèn để làm mềm vị mặn nồng của mắm ruốc.'
      },
      {
        phase: 'Trình bày tô bún',
        title: 'Trụng bún sợi to, xếp thịt chả và chan ngập nước dùng',
        heat: 'Lửa lớn',
        durationMin: 3,
        actions: [
          'Trụng bún tươi sợi to qua nước sôi 10 giây, giũ ráo cho vào tô.',
          'Xếp thịt bắp bò thái lát, chả lụa thái miếng, hành tây thái mỏng và hành lá ngò rí lên trên.',
          'Chan ngập nước dùng đang sôi sùng sục, rắc chút tiêu xay.'
        ],
        visualCue: 'Tô bún đầy đặn hài hòa màu trắng bún, nâu thịt bò, đỏ cam nước dùng và xanh hành lá.',
        caution: 'Chuẩn bị thêm chanh tươi, sa tế ớt và đĩa bắp chuối bào giá đỗ ăn kèm ngay khi còn nóng.'
      }
    ],
    servingGuide: 'Vắt chút chanh tươi, thêm 1 thìa sa tế sả ớt và nhúng bắp chuối bào, giá đỗ, rau thơm vào tô bún nóng hổi.'
  },

  mi_quang_tom_thit: {
    prepChecklist: [
      'Thịt ba chỉ (180g): Rửa sạch, thái miếng vừa ăn dày 5mm. Tôm sú (160g): Cắt bỏ râu và đầu nhọn, rút chỉ lưng nhưng giữ nguyên vỏ cho thịt tôm ngọt chắc.',
      'Trứng gà (2 quả): Luộc chín 10 phút, ngâm nước lạnh bóc vỏ bổ đôi.',
      'Nghệ tươi (15g): Giã nhỏ vắt nước cốt (hoặc dùng 1 thìa cà phê bột nghệ). Hành tím, tỏi băm nhuyễn.',
      'Đậu phộng (50g) rang vàng xát vỏ. Rau sống (xà lách, bắp chuối bào, hành lá) rửa sạch vẩy ráo.'
    ],
    steps: [
      {
        phase: 'Ướp tôm thịt',
        title: 'Ướp riêng tôm và thịt thấm nghệ thơm đậm đà',
        heat: 'Không dùng lửa',
        durationMin: 20,
        actions: [
          'Ướp thịt ba chỉ và tôm với hành tím băm, tỏi băm, nước cốt nghệ, 2 thìa canh nước mắm, 1 thìa cà phê đường, 1/2 thìa cà phê muối và tiêu xay.',
          'Trộn đều và ướp 20 phút cho nguyên liệu lên sắc vàng nghệ đẹp mắt.'
        ],
        visualCue: 'Tôm thịt thấm gia vị ánh vàng nhẹ, thơm mùi hành tỏi.',
        caution: 'Nước nhưn mì Quảng cần đậm vị hơn canh thường vì chỉ chan xâm xấp bát mì.'
      },
      {
        phase: 'Kho nước nhưn',
        title: 'Xào săn thịt tôm và rim nước nhưn vàng óng',
        heat: 'Lửa vừa → Lửa nhỏ',
        durationMin: 25,
        actions: [
          'Phi thơm phần hành tỏi còn lại với 2 thìa canh dầu ăn, cho thịt ba chỉ vào đảo lửa vừa cho săn và hơi tươm mỡ.',
          'Cho tôm vào đảo nhanh 2 phút đến khi vỏ tôm chuyển đỏ cam rực rỡ thì vớt riêng tôm ra bát (để tôm không bị bở khi hầm lâu).',
          'Đổ 600ml nước sôi vào nồi thịt, hạ lửa nhỏ rim 18–20 phút cho thịt mềm. Sau đó thả tôm và trứng luộc vào rim chung thêm 5 phút, nêm lại mắm đường cho đậm đà.'
        ],
        visualCue: 'Nước nhưn sánh nhẹ màu vàng cam bắt mắt, tôm đỏ au, thịt ba chỉ mềm bóng và trứng thấm màu vàng nhạt.',
        caution: 'Canh lượng nước còn lại khoảng 400ml cho 2 tô là chuẩn nhất — không chan lõng bõng như phở.'
      },
      {
        phase: 'Trụng sợi mì',
        title: 'Lót rau sống và trụng nóng sợi mì Quảng',
        heat: 'Lửa lớn',
        durationMin: 2,
        actions: [
          'Xếp một lớp rau sống (xà lách, bắp chuối bào) xuống dưới đáy tô để khi chan nước nóng rau vừa chín tái giòn ngọt.',
          'Trụng nhanh sợi mì Quảng qua nước sôi 10 giây rồi giũ thật ráo, đặt lên trên lớp rau.'
        ],
        visualCue: 'Sợi mì mềm mượt tơi đều, không bị dính bết.',
        caution: 'Nếu sợi mì Quảng tươi mới làm và mềm sẵn, chỉ cần trụng thật nhanh 5 giây.'
      },
      {
        phase: 'Chan nước & thưởng thức',
        title: 'Chan xâm xấp nước nhưn, rắc đậu phộng và bánh tráng',
        heat: 'Không dùng lửa',
        durationMin: 2,
        actions: [
          'Xếp thịt ba chỉ, tôm đỏ, trứng luộc bổ đôi lên trên mặt mì.',
          'Múc nước nhưn nóng chan xâm xấp khoảng 1/3 tô mì, rắc thật nhiều đậu phộng rang và hành lá cắt nhỏ.',
          'Dọn kèm chanh tươi, ớt xanh (hoặc ớt lát) và bánh tráng mè nướng bẻ nhỏ nếu có.'
        ],
        visualCue: 'Tô mì rực rỡ sắc vàng cam, đỏ tôm, xanh rau và trắng bùi của đậu phộng rang.',
        caution: 'Trộn thật đều từ dưới đáy tô lên trước khi ăn để từng sợi mì áo trọn nước nhưn đậm đà.'
      }
    ],
    servingGuide: 'Vắt chút chanh, cắn kèm ớt tươi và trộn đều sợi mì với nước nhưn cùng rau sống bắp chuối giòn mát.'
  },

  ca_nuc_kho_ca_chua: {
    prepChecklist: [
      'Cá nục tươi (450g): Chọn con mắt trong, mang đỏ, thân cứng; cắt bỏ mang và ruột, cạo sạch màng đen dọc xương bụng rồi rửa bằng nước muối pha giấm/chanh để khử tanh tuyệt đối. Thấm thật khô, khứa chéo 2 đường mỗi mặt thân cá.',
      'Cà chua (220g): Bỏ hạt, 1 nửa băm nhuyễn làm sốt, 1 nửa bổ múi cau.',
      'Hành tím (30g), tỏi (20g) băm nhỏ; ớt trái để nguyên hoặc đập dập; hành lá cắt khúc.'
    ],
    steps: [
      {
        phase: 'Rán sơ cá',
        title: 'Rán sơ cá nục vàng hai mặt để cá chắc thịt không tanh',
        heat: 'Lửa vừa',
        durationMin: 8,
        actions: [
          'Ướp sơ cá với 1/2 thìa cà phê muối 10 phút cho thịt cá săn chắc rồi thấm khô lại.',
          'Làm nóng chảo với 3 thìa canh dầu ăn, cho cá vào rán lửa vừa khoảng 3–4 phút mỗi mặt đến khi lớp da bên ngoài vàng săn thì gắp ra đĩa.'
        ],
        visualCue: 'Thân cá săn nguyên con, lớp da vàng nhạt thơm phức không bị tróc nát.',
        caution: 'Phải thấm thật khô mình cá trước khi thả vào chảo dầu nóng để không bị bắn dầu và không dính chảo.'
      },
      {
        phase: 'Xào sốt cà chua',
        title: 'Xào nhuyễn sốt cà chua tạo màu đỏ sánh hấp dẫn',
        heat: 'Lửa vừa',
        durationMin: 5,
        actions: [
          'Dùng nồi đáy dày hoặc chảo sâu lòng, phi thơm hành tím và tỏi băm với 1,5 thìa canh dầu ăn.',
          'Cho cà chua băm cùng 1/2 thìa cà phê muối vào xào lửa vừa 3–4 phút đến khi cà chua mềm nhuyễn ra sốt đỏ sánh.',
          'Nêm 40ml nước mắm ngon, 20g đường (hoặc 1 thìa cà phê nước màu), 1/2 thìa cà phê tiêu xay và 200ml nước sôi khuấy đều.'
        ],
        visualCue: 'Nồi sốt cà chua sôi bùng có màu đỏ cam óng đẹp, thơm nồng hành tỏi nước mắm.',
        caution: 'Dùng nước sôi khi châm vào sốt cá để cá không bị tanh.'
      },
      {
        phase: 'Kho liu riu',
        title: 'Kho cá lửa nhỏ cho sốt thấm sâu vào tận xương',
        heat: 'Lửa nhỏ liu riu',
        durationMin: 30,
        actions: [
          'Nhẹ nhàng xếp cá nục đã rán sơ vào nồi sốt đang sôi, thả ớt trái và nửa phần cà chua múi cau lên trên.',
          'Đun sôi lại 2 phút rồi hạ lửa thật nhỏ, đậy hé nắp kho liu riu 25–30 phút.',
          'Cứ mỗi 10 phút nghiêng nhẹ nồi múc sốt rưới đều lên lưng cá (hạn chế dùng đũa lật nhiều làm vỡ cá).'
        ],
        visualCue: 'Nước kho rút lại sánh đặc óng ánh, thân cá thấm đẫm màu đỏ nâu và mềm ngọt.',
        caution: 'Nếu kho nồi áp suất hoặc kho thêm 20 phút lửa nhỏ nữa thì xương cá sẽ mềm rục như cá hộp.'
      },
      {
        phase: 'Hoàn thiện',
        title: 'Rắc tiêu đen và hành lá thơm nồng',
        heat: 'Tắt bếp',
        durationMin: 1,
        actions: [
          'Nếm lại sốt kho cho đậm vị mặn ngọt hài hòa, rắc hành lá cắt khúc và thật nhiều tiêu đen xay rồi tắt bếp.'
        ],
        visualCue: 'Nồi cá kho sánh đỏ, thơm nức mùi tiêu đen và hành lá.',
        caution: 'Để cá nghỉ 5 phút sau khi tắt bếp, sốt sẽ càng bám bóng đẹp quanh mình cá.'
      }
    ],
    servingGuide: 'Cực kỳ bắt cơm trắng nóng hoặc chấm bánh mì giòn; ăn kèm dưa leo, rau luộc hoặc canh chua rau muống là chuẩn vị miền Trung.'
  },

  banh_xeo_mien_trung: {
    prepChecklist: [
      'Bột bánh xèo (200g): Đọc hướng dẫn trên gói; pha cùng 350ml nước lọc, 100ml nước cốt dừa béo nhẹ, 1/2 thìa cà phê muối và hành lá cắt nhỏ, khuấy mịn qua rây rồi để bột nghỉ ít nhất 20 phút.',
      'Thịt ba chỉ (150g): Thái lát thật mỏng 2mm. Tôm sú (150g): Cắt râu, bỏ đầu nhọn, chẻ lưng rút chỉ đen. Ướp sơ tôm thịt với nhúm muối tiêu.',
      'Giá đỗ (150g) rửa sạch để ráo; rau xà lách, rau thơm, dưa leo thái thanh, bánh tráng cuốn xếp sẵn ra mâm.'
    ],
    steps: [
      {
        phase: 'Pha nước chấm',
        title: 'Pha nước mắm chua ngọt tỏi ớt chuẩn vị trước khi đổ bánh',
        heat: 'Không dùng lửa',
        durationMin: 4,
        actions: [
          'Hòa tan 3 thìa canh đường + 3 thìa canh nước mắm ngon + 9 thìa canh nước ấm + nước cốt 1 quả chanh tươi.',
          'Khuấy tan hết đường rồi thả tỏi ớt băm nhuyễn vào, nêm lại vị chua ngọt dịu (bánh xèo chấm nhiều nước mắm nên pha vừa vị, không quá mặn).'
        ],
        visualCue: 'Bát nước chấm trong đẹp, nổi tỏi ớt đỏ rực.',
        caution: 'Nên pha sẵn nước chấm và bày mâm rau trước vì bánh xèo phải ăn nóng giòn ngay khi vừa rời chảo.'
      },
      {
        phase: 'Xào sơ nhân',
        title: 'Xào thơm tôm thịt trên chảo nóng trước khi tráng bột',
        heat: 'Lửa lớn',
        durationMin: 2,
        actions: [
          'Bắc chảo chống dính đường kính 20–24cm lên bếp, cho 1,5 thìa canh dầu ăn đun thật nóng.',
          'Cho 3–4 lát thịt ba chỉ và 3 con tôm vào đảo nhanh 40 giây cho tôm chuyển đỏ và thịt tươm mỡ thơm.'
        ],
        visualCue: 'Tôm thịt săn thơm, đáy chảo nóng già sẵn sàng tạo tiếng "xèo".',
        caution: 'Khuấy đều tô bột từ đáy lên trước mỗi lần múc vì bột gạo rất dễ lắng dưới đáy tô.'
      },
      {
        phase: 'Đổ bánh giòn',
        title: 'Tráng bột thật mỏng, đậy vung rồi mở vung chiên giòn rụm',
        heat: 'Lửa lớn → Lửa vừa',
        durationMin: 5,
        actions: [
          'Múc 1 muôi bột (khoảng 70–80ml) đổ dọc thành chảo đang nóng nghe tiếng "xèo" lớn, lập tức nghiêng xoay tròn chảo để lớp bột tráng thật mỏng và đều khắp mặt chảo.',
          'Rải một nắm giá đỗ lên một nửa mặt bánh, đậy nắp chảo 1,5 phút ở lửa vừa để giá chín và hơi nóng làm chín mặt bột.',
          'Mở nắp, rưới thêm 1 thìa cà phê dầu dọc viền bánh, hạ lửa vừa chiên tiếp 2–3 phút đến khi viền bánh tách khỏi chảo, chuyển màu vàng nâu giòn rụm thì gấp đôi bánh lại gắp ra đĩa.'
        ],
        visualCue: 'Vỏ bánh mỏng tang, màu vàng nghệ rực rỡ, viền bánh xốp giòn không thấm đọng dầu.',
        caution: 'Nhớ mở nắp ở 2 phút cuối để hơi nước thoát hết thì vỏ bánh mới giòn lâu không bị ỉu.'
      },
      {
        phase: 'Thưởng thức',
        title: 'Cuốn bánh xèo nóng giòn cùng rau sống',
        heat: 'Không dùng lửa',
        durationMin: 2,
        actions: [
          'Xếp bánh xèo nóng lên rổ có lót giấy thấm dầu hoặc lá chuối.',
          'Đặt lá xà lách, rau thơm, dưa leo lên bánh tráng (hoặc dùng lá cải xanh cuốn trực tiếp), kẹp miếng bánh xèo nóng giòn rồi cuốn chặt tay chấm ngập nước mắm chua ngọt.'
        ],
        visualCue: 'Cuốn bánh chắc tay, cắn nghe tiếng giòn rụm hòa quyện vị béo nhẹ và rau sống thanh mát.',
        caution: 'Đổ tới đâu ăn nóng tới đó là ngon nhất.'
      }
    ],
    servingGuide: 'Dùng nóng kèm bánh tráng mỏng, rau xà lách, rau thơm, dưa leo và chén nước mắm tỏi ớt chua ngọt (hoặc nước lèo đậu phộng kiểu miền Trung).'
  },

  ga_nuong_muoi_ot: {
    prepChecklist: [
      'Thịt gà ta (550g, chọn phần đùi góc tư hoặc nửa con): Rửa sạch với muối và chanh, thấm thật khô bằng giấy bếp.',
      'Dùng dao sắc khứa sâu 2–3 đường vào phần thịt dày nhất của đùi gà để gia vị thấm sâu và khi nướng thịt chín đều không bị đỏ xương.',
      'Sả cây (50g) và tỏi (25g) băm thật nhuyễn; lá chanh (10g) thái chỉ; dưa leo cắt lát ăn kèm.'
    ],
    steps: [
      {
        phase: 'Giã sốt muối ớt',
        title: 'Giã nhuyễn sốt muối ớt sả cay nồng đỏ đẹp',
        heat: 'Không dùng lửa',
        durationMin: 5,
        actions: [
          'Cho 1 thìa canh muối hạt, 2–3 trái ớt tươi (tăng giảm tùy khả năng ăn cay) và 1/2 thìa canh đường vào cối giã thật nhuyễn.',
          'Trộn hỗn hợp muối ớt vừa giã với 1/2 phần sả tỏi băm, 20ml dầu hào, 15ml mật ong và 25ml dầu ăn (thêm 1/2 thìa cà phê bột ớt Hàn Quốc hoặc dầu điều để da gà đỏ đẹp) khuấy thật đều.'
        ],
        visualCue: 'Sốt sệt màu đỏ cam óng ánh, thơm nức mùi sả tỏi và cay mặn đậm đà.',
        caution: 'Tránh băm sả quá to vì vụn sả to dễ bị cháy đen khi nướng ở nhiệt cao.'
      },
      {
        phase: 'Ướp gà thấm sâu',
        title: 'Mát-xa sốt muối ớt khắp miếng gà và ướp tối thiểu 45 phút',
        heat: 'Không dùng lửa',
        durationMin: 45,
        actions: [
          'Đeo găng tay, xoa đều 2/3 lượng sốt lên cả mặt da, mặt thịt và miết kỹ vào bên trong các vết khứa sâu.',
          'Bọc kín để ngăn mát tủ lạnh ít nhất 45 phút (ướp 2 tiếng càng đậm vị). Giữ lại 1/3 sốt để phết trong lúc nướng.'
        ],
        visualCue: 'Miếng gà áo đều lớp gia vị đỏ cam hấp dẫn.',
        caution: 'Lấy gà ra khỏi tủ lạnh 10 phút trước khi nướng để thịt hết lạnh sâu, nướng sẽ chín đều mọng nước.'
      },
      {
        phase: 'Nướng 2 giai đoạn',
        title: 'Nướng chín mềm bên trong rồi tăng nhiệt làm giòn da',
        heat: '180°C → 200°C',
        durationMin: 30,
        actions: [
          'Làm nóng nồi chiên không dầu hoặc lò nướng ở 180°C trong 3 phút. Đặt mặt thịt ngửa lên trên (mặt da úp xuống) nướng 12 phút trước.',
          'Lật mặt da lên trên, dùng chổi phết đều lớp sốt muối ớt dự phòng rồi nướng tiếp 12 phút ở 180°C.',
          'Cuối cùng phết nhẹ lớp sốt mỏng lần cuối, tăng nhiệt lên 200°C nướng thêm 4–5 phút để da gà phồng rộp vàng giòn rụm.'
        ],
        visualCue: 'Da gà đỏ bóng giòn rụm, thịt bên trong chín trắng mọng nước (xiên tăm không còn nước hồng).',
        caution: 'Theo dõi sát 4 phút cuối ở 200°C vì mật ong trong sốt rất nhanh sém màu.'
      },
      {
        phase: 'Pha muối chanh & thưởng thức',
        title: 'Chặt miếng, rắc lá chanh và pha muối ớt chanh chấm',
        heat: 'Không dùng lửa',
        durationMin: 3,
        actions: [
          'Để gà nghỉ 5 phút sau khi lấy ra khỏi lò cho nước thịt ổn định rồi mới chặt miếng vừa ăn.',
          'Pha chén muối tiêu/muối ớt với nước cốt 1/2 quả chanh tươi và vài sợi lá chanh cắt nhỏ.',
          'Bày gà ra đĩa rắc lá chanh thái chỉ, ăn kèm dưa leo giòn mát.'
        ],
        visualCue: 'Đĩa gà nướng thơm nức, da giòn bóng, thịt mọng không khô.',
        caution: 'Không chặt gà ngay lập tức khi vừa lấy khỏi lò để tránh thịt bị chảy hết nước ngọt.'
      }
    ],
    servingGuide: 'Ngon xuất sắc khi ăn nóng kèm xôi trắng, bánh mì giòn hoặc cơm trắng; chấm muối ớt chanh và nhâm nhi cùng dưa leo giải ngấy.'
  }
};
