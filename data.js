const data = [
  {
    name: "Mỹ Hiền",
    wish: "Xin chào Nguyễn Thị Mỹ Hiền quê quán Yên Thành Nghệ An. Xin chúc Nguyễn Thị Mỹ Hiền quê quán Yên Thành Nghệ An ngày 20/10 vui vẻ, hay ăn chóng lớn, tiền kiếm nhiều chân chạy được dài. Chúc chị luôn tích cực và bớt nhăn mặt cho đời ló vui. Hết",
    image: "myhien.jpg",
  },
  {
    name: "Khánh Ngọc",
    wish: "Xin là chào Gia Hân, xin chúc Gia Hân k chỉ ngày 20/10 mà mọi ngày đều vui vẻ tươi tắn, luôn nở mãi lụ cười nha. Chúc Gia Hân kiếm được nhiều tiền để đu dc nhiều concert nha!!!!",
    image: "khanhngoc.jpg",
  },
  {
    name: "Thục Uyên",
    wish: "--. ..- .. / . -- / -- --- - / -.. --- .- / .... --- .- / .... --- -. --. --..-- / -. .... .- -. / .-. --- .. / .- -. .... / ... . / .-.. .- -- / -.-. .... --- -. --. / -.-. ..- .- / . -- .-.-.- / - --- .. / -. .- -.-- / .- -. .... / ... . / -.. . -. / -.. .- -. .... / -.-. .- .--. / - .-. .- .. / - .. -- / . -- / ...-- / -....- / -.- .. -.. / -....-",
    image: "thucuyen.jpg",
  },
  {
    name: "Hiền Minh",
    wish: "Chúc Hiền Minh một ngày 20/10 thật ý nghĩa và tràn đầy niềm vui!, Hy vọng bạn luôn giữ được năng lượng tích cực, sự duyên dáng và tinh thần nhiệt huyết trong công việc. Chúc bạn thật nhiều sức khỏe, hạnh phúc và thành công",
    image: "hienminh.jpg",
  },
  {
    name: "Trần Thu Phương",
    wish: "A di đà phật/ Ngày Nhâm Tuất, tháng Ất Dậu, năm Ất Tỵ chúc nữ thí chủ tâm an lạc, có phúc thì hưởng có hoạ thì chạy/ Adidaphat",
    image: "phuong.jpg",
  },
  {
    name: "Nhã Linh",
    wish: "Je suis Vietnamien et je vis en France. Le dernier homme français est mort le 7 mai 1954, alors, au nom des hommes français, je te souhaite une très joyeuse fête du 20 octobre, pleine de beauté et de bonheur. Je t’attends au pied de la tour Eiffel.",
    image: "nhalinh.jpg",
  },
  {
    name: "Triệu Khánh Linh",
    wish: "Nếu bình yên hóa thành hình người, nó vẫn không thể đẹp bằng em. Chúc em 20/10 mãi xinh tươi, cười trọn vẹn",
    image: "trieukhanhlinh.png",
  },
  {
    name: "Quỳnh Anh",
    wish: "その子二十、櫛にながるる黒髪の、おごりの春のうつくしきかな。20/10、あなたに楽しく幸せな一日を願っています。🌸",
    image: "quynhanh.jpg",
  },
  {
    name: "Trần Linh",
    wish: "Chúc Linh có một ngày 20/10 thật rực rỡ và nhiều niềm vui. Chúc em sẽ luôn xinh đẹp, thành công trong công việc, học tập và tìm được những người bạn, môi trường phù hợp để phát triển và thành công nhé. Nếu có dịp lại đi chơi cùng Scieco nhaaaa!!!!",
    image: "tranlinh.png",
  },
  {
    name: "Minh Anh",
    wish: "Năm Tô Lâm thứ hai. Một người đàn ông mặc vest bước vào Vingroup, dáng vẻ mệt mỏi nhưng ánh mắt sắc lạnh. Anh được dẫn lên tầng cao nhất, nơi Phạm Nhật Vượng đang đợi. Không cần lời chào, anh đặt chiếc cặp da lên bàn, mở ra, bên trong lấp lánh vài đồng “Future Coin”. Giọng anh trầm vang trong căn phòng yên tĩnh: “Cầm vàng buôn đất muôn đời thịnh, Future coin chứng vạn kiếp suy.” Phạm Nhật Vượng nhìn anh thật lâu, rồi khẽ gật đầu: — chuyển lời tới MA. Nhớ chúc chị ấy 20/10 bớt nghiệp. Ngoài kia, mưa tạnh. Ánh nắng xuyên qua mây, rọi xuống tòa tháp — như một khởi đầu mới",
    image: "minhanh.jpg",
  },
  {
    name: "Nguyễn Thị Minh Ánh",
    wish: "Chúc Ánh cô gái trầm tính nhưng cực kỳ giỏi và học siêu nhanh của SciEco có một ngày 20/10 thật xinh đẹp và ý nghĩa, hy vọng em sẽ luôn thành công và đạt được những cột mốc mới cho bản thân",
    image: "anhthuctap.png",
  },
  {
    name: "Thanh Huyền",
    wish: "Nhân dịp 20/10, chúc Thanh Huyền một ngày thật vui vẻ, nhận được nhiều hoa và quà nhé! Quan trọng nhất là chúc bạn luôn giữ được năng lượng tích cực, rạng rỡ như bây giờ và thành công trong công việc",
    image: "thanhhuyen.png",
  },
  {
    name: "Lệ An",
    wish: "Chúc Lệ An ngày 20/10 thật vui vẻ và ý nghĩa nhé. Chúc bạn luôn bình an và gặt hái thêm nhiều thành công trong công việc!",
    image: "lean.png",
  },
  {
    name: "Khúc Thị Hà",
    wish: "Chúc cô Hà ngày 20/10 thật nhiều niềm vui, luôn xinh đẹp, nhiệt huyết và tràn đầy năng lượng ạ! 🌷.Hy vọng dưới sự dẫn dắt của cô, SciEco sẽ ngày càng phát triển mạnh mẽ — và sẽ có thêm nhiều chuyến đi chơi, gắn kết để cả công ty cùng vui hết mình hơn nữa ạ! 😄🎉",
    image: "khucthiha.png",
  },
];
