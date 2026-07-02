function userScroll() {
  const navUp = document.querySelector(".nav-up");
  const navDown = document.querySelector(".nav-down");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navDown.classList.add("opacity-0");
      navDown.classList.add("h-0");
      navUp.classList.add("position-fixed");
      navUp.classList.add("top-0");
      navUp.classList.add("pb-3");
      navUp.classList.add("border-bottom");
    } else {
      navDown.classList.remove("opacity-0");
      navDown.classList.remove("h-0");
      navUp.classList.remove("position-fixed");
      navUp.classList.remove("top-0");
      navUp.classList.remove("pb-3");
      navUp.classList.remove("border-bottom");
    }
  });
}

userScroll();

function createListingBtn() {
  let btn = document.querySelector(".create-listing-btn a");
  btn.addEventListener("mouseenter", () => {
    btn.innerHTML =
      "<span class='mx-1'>Create New Listing</span><i class='bi bi-plus-lg mx-1'></i>";
  });
  btn.addEventListener("mouseleave", () => {
    btn.innerHTML = "<i class='bi bi-plus-lg'></i>";
  });
}

createListingBtn();

function likeListing() {
  let icons = document.querySelectorAll(".heart-icon");
  icons.forEach((icon) => {
    icon.addEventListener("mouseenter", () => {
      icon.innerHTML = "<i class='bi bi-heart-fill'></i>";
    });
    icon.addEventListener("mouseleave", () => {
      icon.innerHTML = "<i class='bi bi-heart'></i>";
    });
  });
}

likeListing();

document
  .querySelectorAll(".star-rating:not(.readonly) label")
  .forEach((star) => {
    star.addEventListener("click", function () {
      this.style.transform = "scale(1.2)";
      setTimeout(() => {
        this.style.transform = "scale(1)";
      }, 200);
    });
  });
