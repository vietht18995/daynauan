/**
 * Hướng dẫn nấu ăn cầm tay chỉ việc siêu chi tiết — Nhóm 4: 8 Món Canh cơm nhà & 8 Món Nướng BBQ (16 món).
 */
export const GUIDES_SOUPS_BBQ = {
  // ================= 8 MÓN CANH CƠM NHÀ =================
  canh_cua_mong_toi: {
    prepChecklist: [
      'Cua đồng xay (250g): Cho vào âu lớn cùng 850ml nước lạnh, dùng tay bóp nhẹ cho thịt cua tan đều vào nước rồi lọc qua rây mắt nhỏ 2–3 lần để bỏ hoàn toàn cặn vỏ cứng.',
      'Rau mồng tơi & rau đay (250g): Nhặt lá và ngọn non, rửa sạch rồi thái nhỏ khúc khoảng 1cm để canh mượt dễ chan cơm.',
      'Mướp hương / bầu (180g): Gọt vỏ, bổ dọc làm đôi rồi thái lát xéo dày 0,5cm; hành tím (15g) thái lát mỏng.'
    ],
    steps: [
      {
        phase: 'Đun đóng tảng riêu cua',
        title: 'Khuấy đều trước khi sôi rồi hạ lửa nhỏ cho gạch cua đóng mảng dày',
        heat: 'Lửa vừa → Lửa nhỏ',
        durationMin: 8,
        actions: [
          'Cho 1/2 thìa cà phê muối vào nồi nước cua đã lọc (muối giúp đạm cua kết tủa chắc hơn).',
          'Đặt nồi lên bếp lửa vừa, dùng đũa khuấy nhẹ liên tục theo 1 chiều trong 3–4 phút đầu để thịt cua không lắng cháy đáy.',
          'Ngay khi thấy nước bắt đầu nóng già và váng thịt cua nổi dần lên mặt thì NGỪNG KHUẤY, hạ lửa nhỏ liu riu thêm 3 phút cho tảng riêu đóng chắc hoàn toàn.'
        ],
        visualCue: 'Tảng riêu cua nổi kín mặt nồi màu trắng ngà dày xốp, nước bên dưới trong ngọt.',
        caution: 'Không đun sôi bùng khi chưa gạt riêu kẻo nước cua trào bếp và làm tan nát tảng riêu.'
      },
      {
        phase: 'Thả rau & mướp hương',
        title: 'Gạt nhẹ riêu cua sang một bên và nấu rau mồng tơi mướp xanh mướt',
        heat: 'Lửa vừa lớn',
        durationMin: 4,
        actions: [
          'Dùng muôi nhẹ nhàng gạt tảng riêu cua sang một góc nồi (hoặc vớt tạm ra bát).',
          'Thả mướp hương vào trước 1 phút rồi cho toàn bộ rau mồng tơi rau đay vào nhấn ngập nước, đun sôi bùng trở lại khoảng 2 phút cho rau chín mềm mượt.',
          'Nêm 12ml nước mắm ngon và chút hạt nêm vừa miệng rồi tắt bếp.'
        ],
        visualCue: 'Rau mồng tơi xanh đậm mượt mà, mướp chín trong thơm lừng mùi đồng quê.',
        caution: 'Mở vung khi nấu rau xanh để rau giữ được màu xanh mướt không bị ngả vàng úa.'
      },
      {
        phase: 'Chưng hành phi gạch cua',
        title: 'Rưới hành phi chưng gạch vàng óng lên mặt tô canh',
        heat: 'Lửa nhỏ',
        durationMin: 2,
        actions: [
          'Phi thơm hành tím với 1 thìa cà phê dầu ăn (nếu có gạch vàng lấy từ mai cua thì cho vào đảo nhanh 20 giây cho lên màu vàng cam rực rỡ).',
          'Múc canh ra tô, đặt tảng riêu cua nguyên vẹn lên trên rồi rưới lớp dầu hành gạch cua thơm phức.'
        ],
        visualCue: 'Tô canh cua ngọt lịm tự nhiên, nổi bật tảng riêu và sắc xanh rau mồng tơi.',
        caution: 'Ăn nóng hoặc để nguội bớt chan cơm đều cực kỳ ngon miệng.'
      }
    ],
    servingGuide: 'Cặp đôi hoàn hảo với cà pháo muối giòn, đậu phụ rán chấm mắm tôm hoặc thịt ba chỉ rang cháy cạnh.'
  },

  canh_suon_ham_bi_dao: {
    prepChecklist: [
      'Sườn non (250g): Chặt miếng vừa ăn 3cm, rửa sạch với nước muối loãng.',
      'Bí đao / bí xanh (350g): Gọt sạch vỏ xanh, bổ bỏ phần ruột xốp hạt bên trong (giữ ruột sẽ làm canh bị chua), cắt miếng vuông dày 1,5–2cm.',
      'Hành tím (15g) đập dập; hành lá & ngò rí rửa sạch cắt nhỏ.'
    ],
    steps: [
      {
        phase: 'Chần & hầm sườn trong',
        title: 'Chần sạch sườn và hầm nhỏ lửa lấy nước dùng ngọt thanh',
        heat: 'Lửa lớn → Lửa nhỏ',
        durationMin: 25,
        actions: [
          'Chần sườn trong nước sôi pha chút muối đúng 3 phút, vớt ra rửa thật sạch bọt bẩn dưới vòi nước ấm.',
          'Cho sườn vào nồi với 950ml nước lạnh và hành tím đập dập, đun sôi hớt thật sạch bọt rồi hạ lửa nhỏ đậy hé nắp hầm 20 phút cho sườn chín mềm và ngọt nước.'
        ],
        visualCue: 'Nước hầm sườn trong veo, thơm dịu, thịt sườn mềm róc xương.',
        caution: 'Luôn rửa sạch sườn sau khi chần và mở hé nắp lúc hầm thì nước canh mới trong vắt.'
      },
      {
        phase: 'Nấu bí đao chín tới',
        title: 'Nấu bí đao đúng 6–7 phút để bí mềm ngọt không bị nát hay chua',
        heat: 'Lửa vừa',
        durationMin: 7,
        actions: [
          'Nêm 1/2 thìa cà phê muối/hạt nêm và 15ml nước mắm ngon vào nồi nước sườn trước khi thả bí để miếng bí thấm vị.',
          'Cho bí đao vào nấu ở lửa vừa đúng 6–7 phút đến khi miếng bí chuyển màu xanh hơi trong và dùng đũa xăm nhẹ qua là đạt.'
        ],
        visualCue: 'Miếng bí đao trong mềm còn nguyên góc cạnh, nước canh ngọt dịu thanh mát.',
        caution: 'Không hầm bí quá lâu sẽ làm bí nát nhũn và tiết vị hơi chua.'
      },
      {
        phase: 'Hoàn thiện',
        title: 'Rắc hành ngò và tiêu đen thơm dịu',
        heat: 'Tắt bếp',
        durationMin: 1,
        actions: [
          'Tắt bếp, rắc hành lá, ngò rí cắt nhỏ và chút tiêu đen xay lên mặt nồi rồi múc ra tô.'
        ],
        visualCue: 'Tô canh nóng thanh đạm, nhẹ bụng giải nhiệt.',
        caution: 'Có thể thêm vài lát gừng sợi nếu nấu vào buổi tối trời lạnh.'
      }
    ],
    servingGuide: 'Thưởng thức nóng cùng cơm trắng, rất hợp đi kèm cá kho tộ, thịt kho hoặc gà rang gừng.'
  },

  canh_rau_ngot_thit_bam: {
    prepChecklist: [
      'Rau ngót tươi (250g): Tuốt lấy lá non bỏ cọng cứng, rửa sạch nhiều nước. Dùng hai tay VÒ NHẸ lá rau ngót cho hơi dập (bí quyết giúp rau chín mềm mướt và tiết hết vị ngọt).',
      'Thịt nạc vai xay (120g): Ướp nhanh 5 phút với 1/2 thìa canh nước mắm, chút tiêu và hành tím băm.'
    ],
    steps: [
      {
        phase: 'Xào thơm thịt bằm',
        title: 'Phi hành xào săn tơi thịt bằm giúp nước canh ngọt thơm',
        heat: 'Lửa vừa',
        durationMin: 3,
        actions: [
          'Làm nóng nồi với 10ml dầu ăn, phi thơm hành tím rồi cho thịt bằm vào đảo tơi 2 phút cho thịt chín săn dậy mùi nước mắm.'
        ],
        visualCue: 'Thịt bằm tơi đều, thơm phức không bị vón cục to.',
        caution: 'Đảo đều tay cho thịt tơi trước khi đổ nước.'
      },
      {
        phase: 'Nấu canh rau ngót ngọt lịm',
        title: 'Đun sôi hớt bọt và nấu rau ngót mềm mượt đúng 5 phút',
        heat: 'Lửa lớn → Lửa vừa',
        durationMin: 6,
        actions: [
          'Đổ 850ml nước lọc vào nồi thịt bằm, đun sôi bùng và hớt sạch bọt nổi trên mặt.',
          'Thả rau ngót đã vò nhẹ vào, đun lửa vừa 4–5 phút đến khi lá rau chín mềm đậm màu xanh. Nêm lại 1/2 thìa canh nước mắm và chút muối/hạt nêm vừa miệng rồi tắt bếp.'
        ],
        visualCue: 'Nước canh xanh nhẹ ngọt đậm vị rau ngót và thịt bằm, lá rau mềm dễ nuốt.',
        caution: 'Rau ngót cần nấu chín kỹ khoảng 5 phút (khác với cải xanh) thì ăn mới mềm ngọt không bị sượng cứng.'
      }
    ],
    servingGuide: 'Bát canh bổ dưỡng nấu chỉ mất 10 phút, cực hợp ăn cùng trứng đúc thịt hoặc đậu phụ sốt cà chua.'
  },

  canh_suon_bo_cu_cai: {
    prepChecklist: [
      'Dẻ sườn bò / gân bò (300g): Ngâm nước muối loãng 15 phút, rửa sạch cắt khúc 3,5cm.',
      'Củ cải trắng (220g) và cà rốt (120g): Gọt vỏ sạch, cắt khoanh tròn dày 1,5–2cm (có thể tỉa hoa cho đẹp).',
      'Gừng tươi (20g) đập dập; hành lá ngò rí cắt nhỏ.'
    ],
    steps: [
      {
        phase: 'Chần & hầm mềm bò',
        title: 'Chần sườn bò với gừng rồi ninh nhỏ lửa cho nước trong ngọt sâu',
        heat: 'Lửa lớn → Lửa nhỏ',
        durationMin: 45,
        actions: [
          'Chần dẻ sườn bò với nước sôi và 1 nửa gừng đập dập trong 4 phút, vớt ra rửa thật sạch bọt đen.',
          'Cho sườn bò, 1,1 lít nước lạnh và nửa gừng còn lại vào nồi, đun sôi hớt sạch bọt rồi hạ lửa nhỏ liu riu hầm 35–40 phút (hoặc nồi áp suất 15 phút) cho thịt bò bắt đầu mềm.'
        ],
        visualCue: 'Thịt bò mềm thơm mùi gừng, nước hầm trong veo có lớp váng béo nhẹ.',
        caution: 'Hầm lửa thật nhỏ để thịt bò chín mềm mọng mà nước không bị đục.'
      },
      {
        phase: 'Hầm củ cải cà rốt',
        title: 'Nấu củ cải trắng và cà rốt chín trong ngọt thanh',
        heat: 'Lửa vừa nhỏ',
        durationMin: 15,
        actions: [
          'Thả củ cải trắng và cà rốt vào nồi hầm cùng 1/2 thìa cà phê muối trong 15 phút đến khi củ cải chuyển màu trong mềm và tiết vị ngọt mát.',
          'Nêm lại 15ml nước mắm ngon và chút muối/hạt nêm vừa miệng.'
        ],
        visualCue: 'Củ cải trong mượt, cà rốt mềm ngọt, nước canh đậm đà thanh dịu.',
        caution: 'Nên gọt vỏ củ cải hơi dày một chút để canh không có vị hơi hăng cay.'
      },
      {
        phase: 'Hoàn thiện',
        title: 'Múc tô nóng rắc hành ngò và tiêu đen',
        heat: 'Tắt bếp',
        durationMin: 1,
        actions: [
          'Tắt bếp, múc canh ra tô lớn rắc hành lá ngò rí và chút tiêu đen xay thơm nồng.'
        ],
        visualCue: 'Tô canh nóng hổi bổ dưỡng, thịt bò mềm tan.',
        caution: 'Dọn kèm chén nước mắm gừng hoặc muối tiêu chanh để chấm thịt bò.'
      }
    ],
    servingGuide: 'Món canh bồi bổ tuyệt vời cho ngày lạnh, ăn cùng cơm trắng hoặc chan bún đều rất ngon.'
  },

  canh_bau_nau_tom: {
    prepChecklist: [
      'Quả bầu tươi (350g, chọn trái bầu non cầm chắc tay, ít hạt): Gọt vỏ, rửa sạch rồi băm sợi (kiểu truyền thống miền Nam) hoặc thái lát mỏng dài 4cm.',
      'Tôm tươi (150g): Bóc vỏ, rút chỉ đen dọc lưng rồi dùng sống dao đập dập nhẹ và băm thô (giữ chút thớ tôm cho dai ngọt, không xay nhuyễn quá). Ướp tôm với đầu hành trắng băm, 1/2 thìa nước mắm và nhúm tiêu.',
      'Hành lá ngò rí (30g) cắt nhỏ.'
    ],
    steps: [
      {
        phase: 'Xào thơm tôm',
        title: 'Phi hành xào tôm tươi cho thịt tôm đỏ săn dậy mùi ngọt',
        heat: 'Lửa vừa',
        durationMin: 3,
        actions: [
          'Làm nóng nồi với 12ml dầu ăn, phi thơm hành tím và đầu hành trắng.',
          'Cho tôm đã ướp vào đảo nhanh 1,5 phút đến khi tôm chuyển màu đỏ hồng thơm lừng.'
        ],
        visualCue: 'Tôm đỏ au thơm ngọt, không bị tanh.',
        caution: 'Giữ lửa vừa để tỏi hành và tôm không bị xém cháy đáy nồi.'
      },
      {
        phase: 'Nấu canh bầu chín tới',
        title: 'Nấu bầu đúng 3–4 phút cho miếng bầu trong giòn ngọt lịm',
        heat: 'Lửa lớn',
        durationMin: 6,
        actions: [
          'Đổ 850ml nước lọc vào nồi tôm, bật lửa lớn đun sôi bùng và hớt sạch bọt.',
          'Thả bầu thái sợi vào đảo đều, nấu sôi lại khoảng 3–4 phút đến khi sợi bầu chuyển màu xanh trong mềm vừa (vẫn còn chút giòn ngọt).',
          'Nêm nốt 10ml nước mắm và chút muối vừa ăn, tắt bếp rắc hành ngò và tiêu đen xay.'
        ],
        visualCue: 'Nước canh trong veo ngọt thanh, sợi bầu mềm trong nổi bật cùng tôm đỏ và hành xanh.',
        caution: 'Không đậy nắp hoặc nấu bầu quá lâu vì bầu sẽ mềm nhũn và mất độ ngọt mát.'
      }
    ],
    servingGuide: 'Món canh siêu ngọt mát ăn với cơm trắng, cá kho tộ hoặc tôm rim mặn ngọt.'
  },

  canh_cai_thao_cuon_thit: {
    prepChecklist: [
      'Cải thảo (300g): Tách nguyên khoảng 8–10 lá lớn, rửa sạch rồi dùng dao lạng mỏng bớt phần cuống trắng dày ở gốc lá để khi cuộn không bị gãy.',
      'Hành lá (40g): Giữ nguyên 8–10 cọng lá xanh dài để làm dây buộc cuộn cải thảo.',
      'Thịt nạc vai xay (180g); nấm hương (20g) ngâm nở băm nhỏ; cà rốt (60g) nửa băm nhỏ trộn nhân, nửa tỉa hoa nấu nước.'
    ],
    steps: [
      {
        phase: 'Chần lá & trộn nhân',
        title: 'Chần mềm lá cải thảo, cọng hành và quết nhân thịt nấm hương',
        heat: 'Lửa lớn',
        durationMin: 8,
        actions: [
          'Đun sôi nồi nước, thả lá cải thảo (phần cuống trước) chần nhanh 30–40 giây cho lá mềm dẻo rồi vớt thả nước lạnh, để ráo. Chần nhanh cọng hành lá 10 giây cho dai không đứt.',
          'Trộn đều thịt xay, nấm hương băm, cà rốt băm, hành tím băm, 1 thìa canh nước mắm, 1/2 thìa cà phê hạt nêm và 1/2 thìa cà phê tiêu, quết kỹ 1 phút cho nhân kết dính.'
        ],
        visualCue: 'Lá cải thảo mềm dẻo uốn cong không gãy; nhân thịt dẻo thơm mùi nấm hương.',
        caution: 'Chần lá cải thảo vừa đủ mềm, không luộc lâu làm rách lá.'
      },
      {
        phase: 'Cuộn & buộc gọn đẹp',
        title: 'Gói từng cuộn cải thảo chắc tay và thắt nút bằng cọng hành',
        heat: 'Không dùng lửa',
        durationMin: 6,
        actions: [
          'Trải phẳng lá cải thảo lên thớt, múc 1 thìa nhân thịt đặt ở phía gốc lá, cuộn 1 vòng rồi gấp gọn 2 mép hai bên vào và cuộn tròn kín.',
          'Dùng 1 cọng hành lá đã chần buộc nhẹ quanh giữa cuộn cải thảo thành chiếc nơ nhỏ cố định.'
        ],
        visualCue: 'Các cuộn cải thảo đều tăm tắp, buộc hành xanh đẹp mắt.',
        caution: 'Buộc hành vừa tay không siết quá chặt kẻo đứt cọng hành.'
      },
      {
        phase: 'Nấu canh ngọt trong',
        title: 'Nấu lửa vừa 12 phút để thịt chín ngọt tỏa vị ra nước canh',
        heat: 'Lửa vừa',
        durationMin: 14,
        actions: [
          'Đun sôi 900ml nước với cà rốt tỉa hoa và nhúm muối nhỏ.',
          'Nhẹ nhàng xếp từng cuộn cải thảo vào nồi, hạ lửa vừa hớt bọt và nấu khoảng 12–14 phút cho nhân thịt bên trong chín hoàn toàn.',
          'Nêm lại 1/2 thìa canh nước mắm và chút hạt nêm vừa miệng, rắc tiêu xay rồi múc ra tô.'
        ],
        visualCue: 'Nước canh trong vắt ngọt dịu từ rau củ và thịt nấm, cuộn cải thảo nguyên vẹn đẹp mắt.',
        caution: 'Không đảo mạnh tay để giữ nguyên dáng các cuộn cải thảo.'
      }
    ],
    servingGuide: 'Múc canh nóng ra tô, chấm cuộn cải thảo thịt với nước mắm ớt nguyên chất — vừa đẹp mâm cơm vừa thanh mát.'
  },

  canh_dau_hu_nam_kim_cham: {
    prepChecklist: [
      'Đậu hũ non (250g): Tách nhẹ khỏi hộp, cắt khối vuông 2cm để trên đĩa riêng.',
      'Nấm kim châm (150g): Cắt bỏ 2cm phần gốc, tách thành từng chùm nhỏ vừa ăn, rửa nhẹ tay để ráo.',
      'Thịt nạc vai xay (100g) ướp chút hành tím băm và nước mắm; cà chua (100g) bổ múi cau; hành lá cắt nhỏ.'
    ],
    steps: [
      {
        phase: 'Xào thịt & cà chua',
        title: 'Xào săn thịt bằm với cà chua tạo màu canh đẹp mắt',
        heat: 'Lửa vừa',
        durationMin: 4,
        actions: [
          'Phi thơm hành tím với 10ml dầu ăn trong nồi, cho thịt bằm vào đảo tơi 1,5 phút.',
          'Thêm cà chua bổ múi cau và nhúm muối đảo nhanh 1,5 phút cho cà chua hơi mềm tiết màu đỏ cam nhẹ.'
        ],
        visualCue: 'Thịt bằm tơi thơm, cà chua lên màu đẹp.',
        caution: 'Không xào cà chua quá nát để bát canh trông thanh thoát.'
      },
      {
        phase: 'Nấu nấm & đậu hũ non',
        title: 'Thả nấm kim châm trước rồi cho đậu hũ non sau cùng tránh vỡ',
        heat: 'Lửa vừa',
        durationMin: 5,
        actions: [
          'Đổ 850ml nước lọc vào nồi đun sôi, hớt bọt rồi nêm 12ml nước mắm và 1/2 thìa cà phê muối/hạt nêm.',
          'Thả nấm kim châm vào nấu 2 phút cho nấm chín giòn ngọt.',
          'Nhẹ nhàng trượt từng miếng đậu hũ non vào nồi, nấu sôi nhẹ thêm 2 phút (tránh khuấy mạnh), tắt bếp rắc hành lá và tiêu xay.'
        ],
        visualCue: 'Bát canh nóng trong dịu, đậu hũ trắng mịn nguyên khối xen lẫn nấm kim châm giòn ngọt và cà chua đỏ.',
        caution: 'Nấm kim châm chín rất nhanh, nấu vừa 2–3 phút sẽ giòn ngọt không bị dai.'
      }
    ],
    servingGuide: 'Món canh 10 phút siêu thanh đạm cho bữa tối nhẹ nhàng, rất hợp với trẻ nhỏ.'
  },

  canh_suon_ngo_ngot_khoai_tay: {
    prepChecklist: [
      'Sườn non (250g): Chặt khúc 3cm, rửa sạch nước muối.',
      'Ngô ngọt / bắp Mỹ (250g): Rửa sạch bỏ râu, cắt khoanh dày 3cm (có thể bổ đôi khoanh nếu bắp to).',
      'Khoai tây (150g) và cà rốt (100g): Gọt vỏ cắt khối vừa ăn 2,5cm (ngâm khoai tây nước lạnh cho hết nhựa). Hành tím đập dập; hành ngò cắt nhỏ.'
    ],
    steps: [
      {
        phase: 'Chần & hầm sườn với ngô',
        title: 'Hầm sườn non cùng bắp Mỹ ngay từ đầu cho nước ngọt lịm',
        heat: 'Lửa lớn → Lửa nhỏ',
        durationMin: 22,
        actions: [
          'Chần sườn non trong nước sôi 3 phút rồi rửa thật sạch bọt bẩn.',
          'Đặt nồi với 1 lít nước lạnh, cho sườn non, hành tím đập dập và toàn bộ bắp Mỹ cắt khoanh vào đun sôi, hớt sạch bọt rồi hạ lửa nhỏ hầm 18–20 phút.'
        ],
        visualCue: 'Nước canh trong vàng nhẹ, thơm nức mùi bắp ngọt tự nhiên.',
        caution: 'Cho bắp Mỹ hầm sớm cùng sườn giúp lõi bắp tiết tối đa độ ngọt.'
      },
      {
        phase: 'Hầm khoai tây & cà rốt',
        title: 'Cho cà rốt trước, khoai tây sau để rau củ chín mềm bùi không nát',
        heat: 'Lửa vừa nhỏ',
        durationMin: 14,
        actions: [
          'Thả cà rốt vào hầm trước 5 phút, sau đó mới cho khoai tây vào hầm thêm 8–10 phút đến khi dùng đũa xăm nhẹ qua miếng khoai thấy mềm bùi.',
          'Nêm 12ml nước mắm và 7g muối/hạt nêm vừa ăn, tắt bếp rắc hành lá ngò rí và chút tiêu xay.'
        ],
        visualCue: 'Nồi canh rực rỡ sắc vàng bắp, cam cà rốt, trắng khoai và hành xanh, nước ngọt thanh.',
        caution: 'Không khuấy mạnh tay khi khoai tây đã chín mềm để giữ nước canh trong veo.'
      }
    ],
    servingGuide: 'Bát canh giàu dinh dưỡng cả nhà đều mê, ăn nóng với cơm trắng và món kho hoặc nướng.'
  },

  // ================= 8 MÓN NƯỚNG BBQ CHI TIẾT =================
  ba_chi_nuong_rieng_me: {
    prepChecklist: [
      'Thịt ba chỉ heo (450g): Chọn miếng nạc mỡ đan xen đều, da mỏng; rửa sạch muối chanh, thấm thật khô rồi thái miếng dày khoảng 0,8–1cm dài 6cm.',
      'Riềng tươi (45g) và nghệ tươi (20g): Giã nhuyễn với 2 thìa nước rồi vắt lấy phần nước cốt (lọc bỏ xác to để khi nướng thịt vàng đẹp không bị cháy đen).',
      'Mẻ chua (45ml): Đánh tan lọc qua rây cho mịn. Sả (30g) và hành tím (25g) băm thật mịn.'
    ],
    steps: [
      {
        phase: 'Ướp riềng mẻ thấm sâu',
        title: 'Ướp ba chỉ với cốt riềng nghệ mẻ chua tối thiểu 40 phút',
        heat: 'Không dùng lửa',
        durationMin: 40,
        actions: [
          'Trộn đều sốt ướp gồm: nước cốt riềng, nước cốt nghệ, mẻ lọc mịn, 15ml mắm tôm (hoặc 1,5 thìa canh nước mắm ngon), 15g đường, 20ml dầu ăn và sả hành băm mịn.',
          'Bóp kỹ sốt vào từng miếng ba chỉ, bọc kín để ngăn mát tủ lạnh 40–60 phút cho mẻ làm mềm thớ thịt và dậy hương thơm.'
        ],
        visualCue: 'Miếng ba chỉ lên sắc vàng nghệ dịu, thơm nức mùi riềng mẻ đặc trưng.',
        caution: 'Dầu ăn trong hỗn hợp ướp giúp thịt khi nướng mềm bóng không bị khô xác.'
      },
      {
        phase: 'Nướng xém cạnh thơm lừng',
        title: 'Nướng 2 mặt trên than hoa hoặc nồi chiên không dầu ở 185°C',
        heat: '185°C → 200°C',
        durationMin: 20,
        actions: [
          'Làm nóng nồi chiên không dầu ở 185°C trong 3 phút (hoặc nhóm bếp than hoa đỏ hồng). Xếp thịt thành 1 lớp thoáng không chồng chất.',
          'Nướng mặt 1 trong 10 phút, mở ra lật mặt, phết thêm chút nước ướp dư rồi nướng mặt 2 trong 8 phút.',
          'Tăng lên 200°C nướng thêm 2 phút cuối cho viền mỡ cháy cạnh xém giòn rụm.'
        ],
        visualCue: 'Miếng ba chỉ vàng nâu ruộm óng mỡ, cạnh xém giòn thơm điếc mũi, bên trong mềm ngọt.',
        caution: 'Lót giấy bạc có đục vài lỗ thoát mỡ dưới đáy nồi chiên để thịt không bị ngấm lại dầu thừa.'
      },
      {
        phase: 'Thưởng thức',
        title: 'Thái miếng vừa ăn, cuốn rau sống và chấm mắm tôm chanh',
        heat: 'Không dùng lửa',
        durationMin: 2,
        actions: [
          'Để thịt nghỉ 3 phút rồi cắt miếng vừa gắp, bày lên đĩa lót rau xà lách cùng dưa leo.',
          'Dọn kèm bún tươi và bát mắm tôm đánh bông chanh ớt (hoặc nước mắm tỏi ớt chua ngọt).'
        ],
        visualCue: 'Đĩa thịt nướng vàng ruộm cực kỳ bắt mắt và chống ngấy khi cuốn rau.',
        caution: 'Ăn nóng ngay khi lớp mỡ viền còn giòn thơm.'
      }
    ],
    servingGuide: 'Cuốn thịt nướng riềng mẻ với rau sống, dưa leo và bún tươi hoặc ăn kèm cơm trắng đều cực cuốn.'
  },

  bach_tuoc_nuong_sa_te: {
    prepChecklist: [
      'Bạch tuộc tươi (500g): Bỏ túi mực, mắt và răng ở giữa đầu; cho vào thau bóp thật kỹ với 2 thìa muối hạt + 1/2 quả chanh (hoặc ít trà khô) trong 3 phút để sạch hết nhớt tanh, rửa lại nước lạnh rồi dùng giấy thấm THẬT KHÔ.',
      'Sả (30g) và tỏi (25g) băm thật nhuyễn; rau răm rửa sạch; dưa leo cắt miếng.'
    ],
    steps: [
      {
        phase: 'Ướp sốt sa tế cay bóng',
        title: 'Ướp bạch tuộc thấm sa tế tôm, dầu hào và mật ong',
        heat: 'Không dùng lửa',
        durationMin: 25,
        actions: [
          'Trộn đều 45g sa tế tôm, 20ml dầu hào, 15ml mật ong, tỏi sả băm nhuyễn và 1/2 thìa cà phê muối.',
          'Xoa đều 2/3 sốt vào khắp thân và râu bạch tuộc, ướp trong ngăn mát 20–25 phút (giữ lại 1/3 sốt để quét khi nướng).'
        ],
        visualCue: 'Bạch tuộc áo đều màu đỏ cam bóng mướt, thơm nồng sa tế tỏi sả.',
        caution: 'Thấm thật khô bạch tuộc trước khi ướp để sốt bám chặt không bị trôi tuột.'
      },
      {
        phase: 'Nướng nhiệt cao giữ độ giòn',
        title: 'Nướng nhanh ở 200°C để bạch tuộc giòn sần sật không teo dai',
        heat: '200°C / Than hoa',
        durationMin: 12,
        actions: [
          'Làm nóng nồi chiên không dầu 200°C trong 3 phút (hoặc than hoa rực hồng). Xếp bạch tuộc dàn đều lên vỉ nướng.',
          'Nướng mặt 1 trong 6 phút, sau đó lật mặt, phết đều phần sốt sa tế mật ong còn lại và nướng tiếp 4–6 phút nữa đến khi đầu râu hơi cong xém thơm lừng là lấy ra ngay.'
        ],
        visualCue: 'Bạch tuộc đỏ bóng căng mọng, đầu râu xém cạnh giòn sần sật không bị khô quắt.',
        caution: 'Bạch tuộc chỉ nên nướng nhanh ở nhiệt cao 10–12 phút; nướng quá lâu sẽ ra nhiều nước và dai như cao su.'
      },
      {
        phase: 'Cắt miếng & chấm muối ớt xanh',
        title: 'Cắt khúc vừa ăn và pha muối ớt chanh chuẩn biển miền Trung',
        heat: 'Không dùng lửa',
        durationMin: 2,
        actions: [
          'Dùng kéo cắt râu và thân bạch tuộc thành miếng vừa ăn cỡ 3cm.',
          'Giã muối hạt với ớt tươi, chút đường rồi vắt ngập nước cốt chanh tươi làm nước chấm, dọn cùng rau răm và dưa leo.'
        ],
        visualCue: 'Đĩa bạch tuộc nướng đỏ au nóng hổi, thơm nức mùi biển và sa tế.',
        caution: 'Thưởng thức ngay khi còn nóng để cảm nhận trọn vẹn độ giòn ngọt.'
      }
    ],
    servingGuide: 'Chấm ngập muối ớt chanh kèm vài lá rau răm và lát dưa leo mát giòn — món nướng tụ tập số 1.'
  },

  suon_non_nuong_bbq_mat_ong: {
    prepChecklist: [
      'Sườn non nguyên tảng (600g): Dùng dao nhọn lách vào mặt sau tảng sườn rồi dùng khăn giấy nắm lột sạch lớp màng trắng dai (lột màng giúp gia vị thấm sâu và sườn mềm róc xương).',
      'Thấm khô sườn; tỏi (25g) và hành tím (20g) băm thật mịn; khoai tây (200g) cắt múi cau trộn chút dầu ô liu muối tiêu.'
    ],
    steps: [
      {
        phase: 'Ướp sườn tảng',
        title: 'Mát-xa muối tiêu, tỏi và sốt BBQ thấm sâu tảng sườn',
        heat: 'Không dùng lửa',
        durationMin: 45,
        actions: [
          'Xoa đều 1 thìa cà phê muối, 1 thìa cà phê tiêu đen xay, tỏi hành băm và 1/2 lượng sốt nướng BBQ (45g) lên cả hai mặt tảng sườn.',
          'Bọc kín để ngăn mát ướp tối thiểu 45 phút (ướp 2–4 tiếng càng thấm ngọt).'
        ],
        visualCue: 'Tảng sườn phủ đều lớp sốt BBQ nâu đỏ thơm mùi khói.',
        caution: 'Đừng quên bước lột lớp màng trắng mặt sau sườn.'
      },
      {
        phase: 'Nướng chậm bọc giấy bạc',
        title: 'Nướng kín trong giấy bạc ở 165°C cho thịt mềm róc xương',
        heat: '165°C',
        durationMin: 40,
        actions: [
          'Đặt tảng sườn lên 2 lớp giấy bạc lớn, rưới thêm 2 thìa canh nước lọc (hoặc nước táo/nước cam càng ngon) rồi gói kín các mép giấy bạc.',
          'Nướng trong lò hoặc nồi chiên không dầu ở 165°C suốt 38–40 phút (đồng thời nướng kèm khoai tây múi cau ở 20 phút cuối).'
        ],
        visualCue: 'Mở giấy bạc thấy phần đầu xương hơi lộ ra khỏi thịt, dùng dĩa ấn nhẹ thịt đã mềm tơi.',
        caution: 'Nướng bọc giấy bạc ở nhiệt thấp giúp tảng sườn mềm mọng tan miệng chuẩn nhà hàng Âu Mỹ.'
      },
      {
        phase: 'Phết sốt BBQ mật ong nướng xém',
        title: 'Mở giấy bạc, phết sốt mật ong nướng 200°C cho bóng caramel',
        heat: '200°C',
        durationMin: 10,
        actions: [
          'Trộn 45g sốt BBQ còn lại với 30ml mật ong nguyên chất.',
          'Mở rộng giấy bạc, dùng chổi phết đẫm sốt mật ong lên mặt thịt sườn rồi nướng ở 200°C trong 5 phút. Lấy ra phết thêm 1 lớp sốt nữa nướng tiếp 4–5 phút đến khi mặt sườn sôi sủi bọt bóng bẩy và xém cạnh thơm nức.',
          'Để sườn nghỉ 5 phút rồi mới cắt từng thanh theo khe xương.'
        ],
        visualCue: 'Tảng sườn nâu bóng caramel rực rỡ, thơm nồng mật ong khói, cắn vào thịt tuột khỏi xương.',
        caution: 'Canh sát 4 phút cuối kẻo lớp mật ong bị cháy đen.'
      }
    ],
    servingGuide: 'Dọn nóng cùng khoai tây nướng, xà lách trộn dầu giấm và chén sốt BBQ chấm thêm.'
  },

  bo_my_nuong_bulgogi: {
    prepChecklist: [
      'Ba chỉ bò Mỹ (400g): Xả đông vừa mềm (nếu thích cuộn nấm kim châm, trải phẳng từng lát bò đặt 1 nhúm nấm vào cuộn tròn gọn gàng).',
      'Hành tây (100g) cắt khoanh tròn dày 1cm; tỏi (30g) thái lát mỏng để ăn cuốn; kim chi (200g) cắt miếng vừa.',
      'Rau xà lách (200g) rửa sạch vẩy ráo.'
    ],
    steps: [
      {
        phase: 'Ướp bò Bulgogi',
        title: 'Ướp ba chỉ bò Mỹ thấm sốt Bulgogi, dầu mè và mè trắng rang',
        heat: 'Không dùng lửa',
        durationMin: 20,
        actions: [
          'Trộn nhẹ thịt bò với 75g sốt nướng Bulgogi Hàn Quốc, 10ml dầu mè và 1/2 lượng mè trắng rang trong 15–20 phút (nếu cuộn nấm kim châm thì cuộn xong rồi quét sốt đều bên ngoài).'
        ],
        visualCue: 'Lát thịt bò mềm bóng, thơm dịu hương tương lê dầu mè.',
        caution: 'Ba chỉ bò cắt lát rất mỏng nên chỉ cần ướp 15–20 phút là đã thấm đậm.'
      },
      {
        phase: 'Pha sốt chấm Ssamjang',
        title: 'Pha sốt chấm thịt nướng Hàn Quốc cay ngọt bùi béo',
        heat: 'Không dùng lửa',
        durationMin: 2,
        actions: [
          'Trộn đều 30g tương ớt Gochujang, 5ml dầu mè, 1 thìa cà phê mật ong/đường, 1/2 thìa cà phê tỏi băm và chút mè trắng rang thành sốt chấm đậm đà.'
        ],
        visualCue: 'Chén sốt đỏ nâu sánh thơm mùi dầu mè và mè rang.',
        caution: 'Có thể thêm chút tương đậu Hàn (Doenjang) nếu có để chuẩn vị Ssamjang 100%.'
      },
      {
        phase: 'Nướng xèo xèo & cuốn rau',
        title: 'Nướng nhanh trên chảo gang cùng hành tây, kim chi và ăn cuốn',
        heat: 'Lửa vừa lớn',
        durationMin: 10,
        actions: [
          'Làm nóng chảo gang hoặc bếp nướng điện, phết lớp dầu mỏng rồi xếp thịt bò, khoanh hành tây và ít kim chi lên nướng lửa vừa lớn.',
          'Lật nhanh thịt bò sau 1,5 phút khi mặt dưới xém thơm (cuộn nấm nướng khoảng 3–4 phút cho nấm chín ngọt), rắc mè trắng rang lên trên.',
          'Đặt miếng bò nướng nóng, 1 miếng kim chi và 1 lát tỏi vào lá xà lách, chấm sốt Hàn rồi cuốn gọn thưởng thức.'
        ],
        visualCue: 'Thịt bò xém cạnh mềm mọng quyện vị chua cay của kim chi nướng và rau tươi giòn.',
        caution: 'Không nướng ba chỉ bò quá lâu khiến thịt mất độ béo mềm.'
      }
    ],
    servingGuide: 'Cực hợp làm tiệc nướng BBQ tại bàn cùng gia đình, ăn kèm cơm trắng hoặc mì lạnh/canh kim chi.'
  },

  hau_sua_nuong_mo_hanh: {
    prepChecklist: [
      'Hàu sữa tươi (1kg, ~10–12 con): Chà thật sạch bùn vỏ ngoài rồi tách bỏ 1 nửa vỏ trên, rửa nhẹ bỏ vụn vỏ gãy (giữ lại nước ngọt trong con hàu nếu sạch).',
      'Hành lá (70g) thái nhỏ cho vào bát chịu nhiệt; hành tím (40g) thái lát mỏng đều để phi vàng giòn; đậu phộng (50g) rang vàng giã dập.'
    ],
    steps: [
      {
        phase: 'Phi hành & làm mỡ hành bơ',
        title: 'Phi hành tím vàng giòn và dội mỡ hành bơ thơm ngậy',
        heat: 'Lửa vừa',
        durationMin: 5,
        actions: [
          'Đun nóng 60ml dầu ăn, cho hành tím thái lát vào phi lửa vừa nhỏ đến khi vừa chuyển màu vàng rơm thì vớt ngay ra giấy thấm dầu (hành sẽ tự giòn rụm khi nguội).',
          'Thả 15g bơ lạt vào chính chảo dầu nóng vừa phi hành cho tan chảy, sau đó đổ trực tiếp vào bát hành lá (đã trộn sẵn 1/2 thìa nước mắm và 1 thìa cà phê đường) rồi khuấy đều.'
        ],
        visualCue: 'Mỡ hành xanh mướt bóng bẩy thơm nức mùi bơ; hành phi vàng giòn không cháy đen.',
        caution: 'Dùng dầu vừa phi hành để làm mỡ hành sẽ nhân đôi mùi thơm.'
      },
      {
        phase: 'Nướng hàu béo mọng',
        title: 'Nướng hàu đúng 6–8 phút giữ trọn độ mọng nước ngọt béo',
        heat: '190°C / Than hoa',
        durationMin: 8,
        actions: [
          'Xếp hàu thẳng thăng bằng lên vỉ than hoa hoặc nồi chiên không dầu (có thể vo viên giấy bạc kê đáy vỏ hàu cho khỏi nghiêng đổ nước).',
          'Múc 1 thìa cà phê mỡ hành rưới đều lên từng con hàu rồi nướng ở 190°C trong 6–8 phút đến khi thấy nước hàu sôi sủi bọt và thân hàu căng phồng săn lại là lấy ra ngay.'
        ],
        visualCue: 'Thịt hàu căng bóng nóng hổi ngập trong mỡ hành xanh mướt, không bị teo khô.',
        caution: 'Nướng quá 10 phút sẽ làm hàu teo nhỏ và mất sạch độ béo ngậy.'
      },
      {
        phase: 'Rắc topping & thưởng thức',
        title: 'Rắc hành phi, đậu phộng rang và vắt chút chanh ớt',
        heat: 'Không dùng lửa',
        durationMin: 2,
        actions: [
          'Rắc đậu phộng rang giã dập và hành phi vàng giòn lên từng con hàu nóng, dùng ngay cùng muối ớt chanh hoặc nước mắm chua ngọt.'
        ],
        visualCue: 'Món hàu nướng béo bùi giòn thơm chuẩn quán hải sản.',
        caution: 'Phải ăn ngay khi còn nóng hổi để không bị tanh.'
      }
    ],
    servingGuide: 'Món khai vị hải sản béo ngậy số 1 cho tiệc nướng gia đình, chấm muối tiêu chanh ớt cực đã.'
  },

  ca_hoi_nuong_bo_toi: {
    prepChecklist: [
      'Phi lê cá hồi còn da (350g, dày khoảng 2,5cm): Rửa nhanh bằng nước lạnh pha chút muối loãng (hoặc sữa tươi 5 phút nếu muốn khử tanh tuyệt đối), sau đó dùng giấy bếp thấm THẬT KHÔ cả hai mặt.',
      'Chanh tươi (1 quả): Nửa quả cắt lát tròn mỏng để lót dưới đáy cá; nửa quả vắt lấy nước cốt.',
      'Tỏi (20g) và lá hương thảo/thì là (12g) băm thật nhuyễn; đun chảy 35g bơ lạt.'
    ],
    steps: [
      {
        phase: 'Pha sốt & ướp cá',
        title: 'Phết sốt bơ tỏi mật ong chanh thảo mộc lên phi lê cá hồi',
        heat: 'Không dùng lửa',
        durationMin: 10,
        actions: [
          'Trộn đều 35g bơ chảy, 15ml dầu ô liu, 12ml mật ong, tỏi băm nhuyễn, nước cốt 1/2 quả chanh, lá hương thảo băm, 1/2 thìa cà phê muối và 1/2 thìa cà phê tiêu đen.',
          'Lót giấy nến vào khay nướng, xếp các lát chanh mỏng xuống dưới rồi đặt phi lê cá hồi (mặt da úp xuống trên lát chanh). Rưới và phết đều 2/3 lượng sốt lên mặt cá, để thấm 10 phút.'
        ],
        visualCue: 'Miếng cá hồi cam tươi bóng mượt lớp bơ tỏi và thảo mộc.',
        caution: 'Lót lát chanh dưới da cá giúp cá không dính khay và thơm dịu thanh mát.'
      },
      {
        phase: 'Nướng cá hồi mềm ẩm',
        title: 'Nướng đúng 10–12 phút ở 185°C để lõi cá hồng mọng tan béo',
        heat: '185°C',
        durationMin: 12,
        actions: [
          'Làm nóng nồi chiên không dầu hoặc lò nướng trước ở 185°C trong 3 phút.',
          'Cho khay cá vào nướng 8 phút, sau đó phết nốt 1/3 sốt bơ tỏi còn lại lên mặt cá và nướng thêm 3–4 phút nữa đến khi mặt cá xém vàng nhẹ, dùng dĩa ấn nhẹ thấy thớ cá tách lớp mềm ẩm là lấy ra ngay.'
        ],
        visualCue: 'Mặt cá vàng thơm mùi bơ tỏi mật ong, bên trong hồng mọng ẩm béo, không bị khô bở.',
        caution: 'Không nướng cá hồi quá 14 phút ở nhiệt cao vì cá sẽ bị khô và tiết nhiều váng đạm trắng.'
      }
    ],
    servingGuide: 'Rưới nước sốt bơ chanh đọng dưới khay lên mặt cá, ăn nóng kèm khoai tây nghiền, măng tây áp chảo hoặc cơm trắng.'
  },

  tom_su_nuong_muoi_ot: {
    prepChecklist: [
      'Tôm sú tươi (450g, chọn con to chắc thịt): Cắt bỏ râu, chân và phần đầu nhọn; dùng kéo cắt dọc sống lưng vỏ tôm rồi rạch nhẹ 1/2 thân thịt lấy sạch chỉ đen, rửa sạch thấm khô.',
      'Tỏi (25g) băm thật nhuyễn; hành lá (25g) cắt nhỏ; đun chảy 30g bơ lạt.'
    ],
    steps: [
      {
        phase: 'Giã sốt muối ớt bơ tỏi',
        title: 'Trộn sốt muối ớt sa tế bơ tỏi cay mặn đậm đà',
        heat: 'Không dùng lửa',
        durationMin: 15,
        actions: [
          'Giã nhuyễn 8g muối hạt, 15g ớt tươi và 10g đường cát.',
          'Trộn hỗn hợp muối ớt vừa giã với 30g bơ chảy, 20g sa tế tôm và tỏi băm nhuyễn thành sốt sệt đỏ cam.',
          'Nhét đều sốt vào khe lưng đã chẻ của từng con tôm và xoa nhẹ bên ngoài, ướp 15 phút (nếu nướng than có thể xiên que tre từ đuôi lên đầu cho thẳng đẹp).'
        ],
        visualCue: 'Từng con tôm bám đẫm sốt đỏ bóng thơm lừng mùi bơ tỏi ớt.',
        caution: 'Ướp vừa đủ 15 phút để thịt tôm thấm gia vị mà vẫn giữ trọn độ giòn ngọt.'
      },
      {
        phase: 'Nướng tôm lửa lớn',
        title: 'Nướng 200°C trong 7–9 phút cho vỏ tôm đỏ giòn thịt mọng ngọt',
        heat: '200°C / Than hoa',
        durationMin: 9,
        actions: [
          'Làm nóng nồi chiên không dầu ở 200°C (hoặc bếp than hoa rực). Xếp tôm dàn đều 1 lớp, nướng 5 phút rồi lật mặt, phết thêm chút sốt dư nướng tiếp 3–4 phút.',
          'Khi thấy vỏ tôm chuyển đỏ au rực rỡ, rìa vỏ hơi cháy xém thơm phức là gắp ra ngay, rắc hành lá lên trên.'
        ],
        visualCue: 'Tôm đỏ rực căng bóng, bóc vỏ thấy thịt tôm trắng giòn thấm sốt cay béo.',
        caution: 'Không nướng quá 10 phút làm thịt tôm bị khô dính sát vỏ.'
      }
    ],
    servingGuide: 'Vắt chút chanh tươi và chấm muối ớt xanh hoặc tương ớt; siêu ngon cho tiệc BBQ gia đình.'
  },

  ca_tim_nuong_mo_hanh_thit_bam: {
    prepChecklist: [
      'Cà tím dài tươi (400g, 2 trái vỏ căng bóng): Rửa sạch, giữ nguyên cuống, dùng nĩa xăm 6–8 lỗ nhỏ quanh thân quả (giúp hơi thoát ra khi nướng không bị nổ vỏ) rồi phết lớp dầu ăn thật mỏng bên ngoài.',
      'Thịt nạc vai xay (120g); hành lá (50g) cắt nhỏ; đậu phộng (40g) rang giã dập; tỏi, hành tím, ớt băm nhỏ.'
    ],
    steps: [
      {
        phase: 'Nướng cà tím mềm rục',
        title: 'Nướng nguyên quả cà tím cho ruột mềm ngọt thơm khói',
        heat: '200°C / Bếp than',
        durationMin: 16,
        actions: [
          'Đặt nguyên quả cà tím vào nồi chiên không dầu 200°C nướng 15–16 phút (lật mặt ở phút thứ 8), hoặc nướng trực tiếp trên bếp gas/than hoa đến khi vỏ hơi nhăn xém và bóp nhẹ thấy ruột mềm rục.',
          'Lấy cà ra, dùng dao rạch bổ dọc chính giữa quả cà (không cắt đứt hẳn đáy), banh nhẹ hai bên tạo thành chiếc thuyền rồi dùng nĩa khứa nhẹ vài đường trên phần ruột cà nóng hổi.'
        ],
        visualCue: 'Ruột cà tím chín mềm mịn màu trắng kem bốc hơi thơm khói.',
        caution: 'Nhớ xăm vài lỗ nhỏ quanh vỏ trước khi nướng để cà không bị nổ.'
      },
      {
        phase: 'Xào thịt bằm & làm mỡ hành',
        title: 'Xào thơm thịt bằm, dội mỡ hành xanh và pha mắm tỏi ớt',
        heat: 'Lửa vừa',
        durationMin: 6,
        actions: [
          'Phi thơm hành tỏi, xào săn thịt bằm với 1 thìa canh nước mắm và chút tiêu rồi trút ra bát.',
          'Đun nóng 35ml dầu ăn dội trực tiếp vào bát hành lá (có nhúm muối đường nhỏ) tạo mỡ hành xanh mướt.',
          'Pha nhanh 2 thìa nước mắm chua ngọt tỏi ớt (1,5 thìa nước mắm + 1 thìa đường + 2 thìa nước ấm + chút chanh tỏi ớt).'
        ],
        visualCue: 'Thịt bằm thơm đậm, mỡ hành xanh bóng rực rỡ.',
        caution: 'Nước mắm rưới cà tím cần pha chua ngọt nhẹ để khi chan lên cà ăn không bị mặn.'
      },
      {
        phase: 'Phủ topping & thưởng thức',
        title: 'Trải thịt bằm, rưới ngập mỡ hành, đậu phộng và mắm tỏi ớt',
        heat: 'Không dùng lửa',
        durationMin: 2,
        actions: [
          'Dàn đều thịt bằm xào lên khắp mặt ruột cà tím đang nóng, rưới ngập mỡ hành xanh, chan đều nước mắm tỏi ớt chua ngọt rồi rắc thật nhiều đậu phộng rang giã dập.'
        ],
        visualCue: 'Đĩa cà tím nướng nóng hổi bóng mượt, mềm ngọt béo bùi cực kỳ hấp dẫn.',
        caution: 'Nướng lại nhanh 1 phút trong nồi chiên sau khi rải thịt bằm mỡ hành nếu muốn món nóng rẫy.'
      }
    ],
    servingGuide: 'Múc trọn miếng cà tím mềm ngọt kèm thịt bằm mỡ hành đậu phộng ăn với cơm trắng nóng — siêu rẻ mà cực đưa cơm.'
  }
};
