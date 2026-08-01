document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".navbar .nav-link");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((item) => item.classList.remove("active"));
      link.classList.add("active");
    });
  });
});
let charity = {
  data: [
    {
      title: "Chiến dịch trồng cây",
      description:
        "Mỗi đóng góp giúp trồng thêm cây xanh và bảo vệ môi trường.",
      progress: "Đã được quyên góp: 2.000.000₫",
    },
    {
      title: "Quỹ hỗ trợ rừng bị cháy",
      description:
        "Hỗ trợ khắc phục thiệt hại và phục hồi hệ sinh thái sau hỏa hoạn.",
      progress: "Đã được quyên góp: 5.000.000₫",
    },
    {
      title: "Ngày hội xanh cộng đồng",
      description:
        "Tạo sân chơi cho cộng đồng tham gia làm sạch môi trường và bảo vệ rừng.",
      progress: "Đã được quyên góp: 10.000.000₫",
    },
    {
      title: "Quỹ bảo vệ nguồn nước",
      description:
        "Giúp duy trì và bảo vệ nguồn nước sạch cho các khu vực sinh sống.",
      progress: "Đã được quyên góp: 1.000.000₫",
    },
  ],
};

for (let items of charity.data) {
  let card = document.createElement("div");
  card.classList.add("card", "h-100");

  let body = document.createElement("div");
  body.classList.add("card-body");

  let title = document.createElement("h5");
  title.classList.add("card-title", "fw-bold");
  title.innerHTML = items.title;

  let description = document.createElement("p");
  description.classList.add("card-text");
  description.innerHTML = items.description;

  let progress = document.createElement("p");
  progress.classList.add("text-success", "fw-semibold");
  progress.innerHTML = items.progress;

  let donateLink = document.createElement("a");
  donateLink.href = "donate.html";
  donateLink.classList.add("btn", "btn-success", "btn-sm", "donate-link");
  donateLink.textContent = "Đóng góp ngay";

  body.appendChild(title);
  body.appendChild(description);
  body.appendChild(progress);
  body.appendChild(donateLink);
  card.appendChild(body);
  document.getElementById("charity-list").appendChild(card);
}
