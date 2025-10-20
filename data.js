const data = [
  {
    name: "Mỹ Hiền",
    wish: "Xin chào Nguyễn Thị Mỹ Hiền quê quán Yên Thành Nghệ An. Xin chúc Nguyễn Thị Mỹ Hiền quê quán Yên Thành Nghệ An ngày 20/10 vui vẻ, hay ăn chóng lớn, tiền kiếm nhiều chân chạy được dài. Chúc chị luôn tích cực và bớt nhăn mặt cho đời ló vui. Hết",
    image:
      "https://scontent.fhan14-1.fna.fbcdn.net/v/t39.30808-6/559007803_2052705718849828_5267298761918253789_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeH-SFlRLiM7DA3F269MqzUTEDrEmn4yNEkQOsSafjI0STkQ2RhZpoOBhzAn7o2U0XTrPbyl9MD2uWz658mAJcse&_nc_ohc=5d5pMW6eCzcQ7kNvwF6FyhT&_nc_oc=AdkBCSHuXVvEkAOA0_uYq7gCamiDfM5TMmujGsNnuyBUfJvQvUSr6virhGI66I9AL7dwHn3pOa2B98OyQfV0jWfs&_nc_zt=23&_nc_ht=scontent.fhan14-1.fna&_nc_gid=Op-_vKfl6waBWaCrYUqlgA&oh=00_AffV1dZvlDPawqZYUBdbr0rLi1TesHjUNZi4_QJf0dXqHg&oe=68FB90ED",
  },
  {
    name: "Khánh Ngọc",
    wish: "Xin là chào Gia Hân, xin chúc Gia Hân k chỉ ngày 20/10 mà mọi ngày đều vui vẻ tươi tắn, luôn nở mãi lụ cười nha. Chúc Gia Hân kiếm được nhiều tiền để đu dc nhiều concert nha!!!!",
    image:
      "https://scontent.fhan14-5.fna.fbcdn.net/v/t39.30808-6/481167762_1302371884373581_4049163767291095166_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeGpNe854QM4NbZWPFYbr9X6E1HrzUv8xYkTUevNS_zFiVN5UqxEMncdslkYN-aiJVnlgE6LRZHbgeU1f1wfBsza&_nc_ohc=E-YcEtAkhGgQ7kNvwH-UKS8&_nc_oc=AdliYQhtq0kb5mRg67B8LW5jZEAln27hZlKW2yCuI9bcQv81_D1g2EQRFRpOl3OKcpSF1zdK3kMSj8zllGXawDLd&_nc_zt=23&_nc_ht=scontent.fhan14-5.fna&_nc_gid=rjaUy12RpAWFZKc-6qX0aA&oh=00_AffAclCsqVByW31bKGWO4VcUpj0MJdplZfVuZk5lLc_-sA&oe=68FB8FB4",
  },
  {
    name: "Thục Uyên",
    wish: "--. ..- .. / . -- / -- --- - / -.. --- .- / .... --- .- / .... --- -. --. --..-- / -. .... .- -. / .-. --- .. / .- -. .... / ... . / .-.. .- -- / -.-. .... --- -. --. / -.-. ..- .- / . -- .-.-.- / - --- .. / -. .- -.-- / .- -. .... / ... . / -.. . -. / -.. .- -. .... / -.-. .- .--. / - .-. .- .. / - .. -- / . -- / ...-- / -....- / -.- .. -.. / -....-",
    image:
      "https://scontent.fhan14-3.fna.fbcdn.net/v/t39.30808-6/484951902_1651761282398151_1400995621060846964_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeHo8ypOrHmnGvOlWZ_WaIoh0Lp79z72b8HQunv3PvZvwdIFE-bcd96JSdDxIfHk6KIiZ9vNAXYDGXZqR-sb3PNm&_nc_ohc=Ue_w50RW6JcQ7kNvwF9tqSc&_nc_oc=Adn4cPvoPhm6nJJGtanDaPY7gZdxRWJIyaWVGq6nB1PGczDSBC2lbdel-OJP9vTUyxe0Vm50O1TeqsRJV0o6MMXO&_nc_zt=23&_nc_ht=scontent.fhan14-3.fna&_nc_gid=DzZPkedns00K3xaOI9jo0w&oh=00_Afd_XgF_8Mtiiy8XkaBLzzKKjMv4ZYzW--7nksMI30YkpQ&oe=68FBA66D",
  },
  {
    name: "Hiền Minh",
    wish: "Chúc Hiền Minh một ngày 20/10 thật ý nghĩa và tràn đầy niềm vui!, Hy vọng bạn luôn giữ được năng lượng tích cực, sự duyên dáng và tinh thần nhiệt huyết trong công việc. Chúc bạn thật nhiều sức khỏe, hạnh phúc và thành công",
    image:
      "https://scontent.fhan14-2.fna.fbcdn.net/v/t39.30808-6/496945853_2432061590512019_4630799650676933827_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeF-_0kUMjFWUYAfljjUm9gAvxxqqxJtPwm_HGqrEm0_CbvmzpTJhWP_MJxJ5TL2G2h9tmR_-IY7P8bmodnrUBT2&_nc_ohc=gKLMgRBfRckQ7kNvwGkpnpa&_nc_oc=AdlgBdjsgFwLfsCtMBDVqcxJDaP9ODcVqDlbwh4pdsF4qEDeeh8KvaweldAwQmiNZXFl-JLAmcJZuA8f1A2HDSU6&_nc_zt=23&_nc_ht=scontent.fhan14-2.fna&_nc_gid=dhkGEPrGVrsYEAf4WO91BQ&oh=00_Afe-d9G21BtDkamLyegI8oXaPuXYvn8tF4SEAQP4EylJfA&oe=68FBA625",
  },
  {
    name: "Trần Thu Phương",
    wish: "A di đà phật/ Ngày Nhâm Tuất, tháng Ất Dậu, năm Ất Tỵ chúc nữ thí chủ tâm an lạc, có phúc thì hưởng có hoạ thì chạy/ Adidaphat",
    image:
      "https://scontent.fhan14-1.fna.fbcdn.net/v/t39.30808-6/483377873_629182046532058_6305706877678463697_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeHtoatk7j5-_tNFkhUzeZ5dKSZ9smSGlS4pJn2yZIaVLmikQFCCmEorMJNx5wAIhNgyQ2LILbc0RXRIAgJJ0bC6&_nc_ohc=HBZHgZ-2AgEQ7kNvwHQLv84&_nc_oc=AdkAHkpa8hMY9MrBM0LRAmSdLJSFAvyG7MTCz9-xR59ajVxxpI-gqEjdb0Ce3BClaR3pAuphMrguc0004Vn_h1FR&_nc_zt=23&_nc_ht=scontent.fhan14-1.fna&_nc_gid=6WAUOW3jX5hM2MjCL8g9ag&oh=00_AfdJTc8EqM87vM0gSAK4vWI5pncDBlsEn4gB_VnzgJNUVA&oe=68FB9D4C",
  },
  {
    name: "Nhã Linh",
    wish: "Je suis Vietnamien et je vis en France. Le dernier homme français est mort le 7 mai 1954, alors, au nom des hommes français, je te souhaite une très joyeuse fête du 20 octobre, pleine de beauté et de bonheur. Je t’attends au pied de la tour Eiffel.",
    image:
      "https://scontent.fhan14-1.fna.fbcdn.net/v/t39.30808-6/482212803_2222434568150312_8396422523732716521_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=a5f93a&_nc_eui2=AeEYeA4UKantMEns3_F2U7YONn_K92ixJ0c2f8r3aLEnR1h0EzQpXJpTSG65y78r806XjQoSRQQi1M9roz-4Bwna&_nc_ohc=lFKymuXVw2wQ7kNvwHUO_Vf&_nc_oc=AdlAgvXV5hojXfjXLmHMsc5tTGjM9WAT5kVkEpk9b6RmEYG7YymKNJeynFRTyNUk4i_B7TCuFRqF6S2tek5zuBU9&_nc_zt=23&_nc_ht=scontent.fhan14-1.fna&_nc_gid=dOLmzd7RJv6gfumrt4CySQ&oh=00_AffIhg-e5SiB9jMbDoKZAm1_h7fTsW7dGZ00FNH6TA8Tqg&oe=68FB91AE",
  },
  {
    name: "Triệu Khánh Linh",
    wish: "Nếu bình yên hóa thành hình người, nó vẫn không thể đẹp bằng em. Chúc em 20/10 mãi xinh tươi, cười trọn vẹn",
    image:
      "https://scontent.fhan14-1.fna.fbcdn.net/v/t39.30808-6/482212803_2222434568150312_8396422523732716521_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=a5f93a&_nc_eui2=AeEYeA4UKantMEns3_F2U7YONn_K92ixJ0c2f8r3aLEnR1h0EzQpXJpTSG65y78r806XjQoSRQQi1M9roz-4Bwna&_nc_ohc=lFKymuXVw2wQ7kNvwHUO_Vf&_nc_oc=AdlAgvXV5hojXfjXLmHMsc5tTGjM9WAT5kVkEpk9b6RmEYG7YymKNJeynFRTyNUk4i_B7TCuFRqF6S2tek5zuBU9&_nc_zt=23&_nc_ht=scontent.fhan14-1.fna&_nc_gid=dOLmzd7RJv6gfumrt4CySQ&oh=00_AffIhg-e5SiB9jMbDoKZAm1_h7fTsW7dGZ00FNH6TA8Tqg&oe=68FB91AE",
  },
  {
    name: "Quỳnh Anh",
    wish: "その子二十、櫛にながるる黒髪の、おごりの春のうつくしきかな。20/10、あなたに楽しく幸せな一日を願っています。🌸",
    image:
      "https://scontent.fhan14-1.fna.fbcdn.net/v/t39.30808-6/481215809_4385421611778013_2399137531381913246_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=a5f93a&_nc_eui2=AeGtbVVor9O27F9BqIxwP5oBKxwztGbeSpMrHDO0Zt5Kk7o6HfQgYFPGow8wrDXp6Wj3xUKfkoflbWLiss377TCl&_nc_ohc=tRbSGXAkc8cQ7kNvwGfTAkC&_nc_oc=AdnM-1hVkh5DaPGEZ3AbO5ywXyyvVFHsWKtSNVXnYsyJdnnzuUs3ux6Lrb76pqpmCkx8MHnYsqYJVz05F36Gbu3y&_nc_zt=23&_nc_ht=scontent.fhan14-1.fna&_nc_gid=A4xLHqduEQrMkwhcZHVchw&oh=00_AfcL_Y451V5B95IU3pv-rFTgsGVeyIcI7TsfM4Nxwoo6Zw&oe=68FBA6EE",
  },
  {
    name: "Trần Linh",
    wish: "Chúc Linh có một ngày 20/10 thật rực rỡ và nhiều niềm vui. Chúc em sẽ luôn xinh đẹp, thành công trong công việc, học tập và tìm được những người bạn, môi trường phù hợp để phát triển và thành công nhé. Nếu có dịp lại đi chơi cùng Scieco nhaaaa!!!!",
    image:
      "https://instagram.fhan14-2.fna.fbcdn.net/v/t51.29350-15/304910055_393972519551036_3021762904062708342_n.jpg?stp=dst-jpg_e35_tt6&efg=eyJ2ZW5jb2RlX3RhZyI6IkZFRUQuaW1hZ2VfdXJsZ2VuLjE0NDB4MTgwMC5zZHIuZjI5MzUwLmRlZmF1bHRfaW1hZ2UuYzIifQ&_nc_ht=instagram.fhan14-2.fna.fbcdn.net&_nc_cat=108&_nc_oc=Q6cZ2QH5HUwc2-yDlRCMgzX-hWDx4qESJ3n2qzyNeisNXVJiWWHSmMDDY3B-Dqiv3-F-ceV5xU3_Re7CWHAL9e9uab2Z&_nc_ohc=y1rNoSvmWrYQ7kNvwEjn4gS&_nc_gid=vTQuiZY_c_SrczmSoorpCw&edm=AP4sbd4BAAAA&ccb=7-5&ig_cache_key=MjkxNzgwNzU4NzgxNjQ4MTc0Ng%3D%3D.3-ccb7-5&oh=00_AffkGsTQ6i6_zwk9NUXeoT7Py_fusnS7EUtuvTzgmdY3rA&oe=68FB8467&_nc_sid=7a9f4b",
  },
  {
    name: "Minh Anh",
    wish: "Năm Tô Lâm thứ hai. Một người đàn ông mặc vest bước vào Vingroup, dáng vẻ mệt mỏi nhưng ánh mắt sắc lạnh. Anh được dẫn lên tầng cao nhất, nơi Phạm Nhật Vượng đang đợi. Không cần lời chào, anh đặt chiếc cặp da lên bàn, mở ra, bên trong lấp lánh vài đồng “Future Coin”. Giọng anh trầm vang trong căn phòng yên tĩnh: “Cầm vàng buôn đất muôn đời thịnh, Future coin chứng vạn kiếp suy.” Phạm Nhật Vượng nhìn anh thật lâu, rồi khẽ gật đầu: — chuyển lời tới MA. Nhớ chúc chị ấy 20/10 bớt nghiệp. Ngoài kia, mưa tạnh. Ánh nắng xuyên qua mây, rọi xuống tòa tháp — như một khởi đầu mới",
    image:
      "https://scontent.fhan14-5.fna.fbcdn.net/v/t39.30808-1/395605229_6762284710553142_7040270661308373067_n.jpg?stp=dst-jpg_s200x200_tt6&_nc_cat=106&ccb=1-7&_nc_sid=e99d92&_nc_eui2=AeHhLkuIOGXfrBP_mFPJNh_GMhiyBKUoPW8yGLIEpSg9b4ikjbkZ7VoLpzqy0t4mokSHUc9tHlKJQSFX53DCNW-H&_nc_ohc=JINKXZ9QOTUQ7kNvwGOi5rG&_nc_oc=AdnupRk51sfd4F3X6gCf_ucNs33kofjmHrfYV86ZlHDtfEaEkgf9OeZsYFT6x1lM2J3x45D-nNbRCugoJithmjD1&_nc_zt=24&_nc_ht=scontent.fhan14-5.fna&_nc_gid=wrwKQj1qt3qY-I9Pm7OE9g&oh=00_AffXGnVnzB9vl0ylXefYsTdz82JWAwMxvjxodcc3ciWpbA&oe=68FB7C02",
  },
  {
    name: "Ánh",
    wish: "Chúc Ánh – cô gái trầm tính nhưng cực kỳ giỏi và học siêu nhanh của SciEco – có một ngày 20/10 thật xinh đẹp và ý nghĩa, hy vọng em sẽ luôn thành công và đạt được những cột mốc mới cho bản thân",
    image:
      "https://velle.vn/wp-content/uploads/2025/06/Anh-Avatar-Dep-Cho-Con-Gai-16.jpg",
  },
  {
    name: "Thanh Huyền",
    wish: "Nhân dịp 20/10, chúc Thanh Huyền một ngày thật vui vẻ, nhận được nhiều hoa và quà nhé! Quan trọng nhất là chúc bạn luôn giữ được năng lượng tích cực, rạng rỡ như bây giờ và thành công trong công việc",
    image:
      "https://velle.vn/wp-content/uploads/2025/06/Anh-Avatar-Dep-Cho-Con-Gai-16.jpg",
  },
  {
    name: "Lệ An",
    wish: "Chúc Lệ An ngày 20/10 thật vui vẻ và ý nghĩa nhé. Chúc bạn luôn bình an và gặt hái thêm nhiều thành công trong công việc!",
    image:
      "https://velle.vn/wp-content/uploads/2025/06/Anh-Avatar-Dep-Cho-Con-Gai-16.jpg",
  },
  {
    name: "Khúc Thị Hà",
    wish: "Chúc cô Hà ngày 20/10 thật nhiều niềm vui, luôn xinh đẹp, nhiệt huyết và tràn đầy năng lượng ạ! 🌷.Hy vọng dưới sự dẫn dắt của cô, SciEco sẽ ngày càng phát triển mạnh mẽ — và sẽ có thêm nhiều chuyến đi chơi, gắn kết để cả công ty cùng vui hết mình hơn nữa ạ! 😄🎉",
    image:
      "https://velle.vn/wp-content/uploads/2025/06/Anh-Avatar-Dep-Cho-Con-Gai-16.jpg",
  },
];
