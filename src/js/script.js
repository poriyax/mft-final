import axios from "axios";
import $ from "jquery";

const DATA_URL = "/assets/data/data.json";
const USERS_API_URL = "http://localhost:3000/users";

const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
}[character]));

const getCreatorById = function (creators, id) {
  return creators.find((creator) => Number(creator.id) === Number(id));
};

const categoryClassById = {
  1: "category-art", 2: "category-collect", 3: "category-music", 4: "category-photo",
  5: "category-video", 6: "category-utility", 7: "category-sport", 8: "category-worlds",
};

const renderCollection = function (collection, creator) {
  const images = Array.isArray(collection.images) ? collection.images : [];
  const firstImage = images[0] || "/images/dsgn-animals.jpg";
  const secondImage = images[1] || firstImage;
  const thirdImage = images[2] || firstImage;
  const creatorName = creator?.name || "Unknown creator";
  const totalItems = Number(collection.total_items || 0).toLocaleString("en-US");

  $("#collections-list").append(`
    <article class="collection-feature">
      <div class="collection-main-image">
        <img src="${escapeHTML(firstImage)}" alt="${escapeHTML(collection.name)} collection artwork" loading="lazy" />
      </div>
      <div class="collection-thumbs">
        <img src="${escapeHTML(secondImage)}" alt="${escapeHTML(collection.name)} artwork 2" loading="lazy" />
        <img src="${escapeHTML(thirdImage)}" alt="${escapeHTML(collection.name)} artwork 3" loading="lazy" />
        <div class="collection-count">${totalItems}+</div>
      </div>
      <div class="collection-meta">
        <div><h3>${escapeHTML(collection.name)}</h3><div class="artist-line"><span class="artist-dot">✦</span><span>${escapeHTML(creatorName)}</span></div></div>
        ${Number(collection.id) === 1 ? '<span class="collection-tag">Popular this week</span>' : ""}
      </div>
    </article>
  `);
};

const renderCreator = function (creator, position = 0) {
  const avatar = creator.image || "/images/avatar-1.jpg";
  const sales = Number(creator.total_sales || 0).toFixed(2);
  $("#creators-list").append(`
    <article class="creator-card">
      <span class="creator-rank">${position + 1}</span>
      <img src="${escapeHTML(avatar)}" alt="${escapeHTML(creator.name)} avatar" loading="lazy" />
      <div><h3>${escapeHTML(creator.name)}</h3><p><span>Total Sales:</span> <b>${sales} ${escapeHTML(creator.currency || "ETH")}</b></p></div>
    </article>
  `);
};

const renderCategory = function (category) {
  const className = categoryClassById[Number(category.id)] || "category-art";
  const background = category.image ? `--category-image: url('${escapeHTML(category.image)}')` : "";
  $("#categories-list").append(`
    <a class="category-card ${className}" href="#discover" style="${background}">
      <span class="category-icon" aria-hidden="true">${escapeHTML(category.icon || "✧")}</span>
      <b>${escapeHTML(category.name)}</b>
    </a>
  `);
};

const renderNFT = function (nft, creator) {
  const creatorName = creator?.name || "Unknown creator";
  const price = nft.price || {};
  const bid = nft.highest_bid || {};
  const category = nft.category || "all";
  $("#nfts-list").append(`
    <article class="nft-card" data-category="${escapeHTML(category)}">
      <img src="${escapeHTML(nft.image || "/images/distant-galaxy.jpg")}" alt="${escapeHTML(nft.name)} digital artwork" loading="lazy" />
      <div class="nft-card-body">
        <h3>${escapeHTML(nft.name)}</h3>
        <p class="artist-line"><span class="artist-dot">✦</span> ${escapeHTML(creatorName)}</p>
        <div class="nft-prices">
          <div><small>Price</small><b>${Number(price.amount || 0).toFixed(2)} ${escapeHTML(price.currency || "ETH")}</b></div>
          <div><small>Highest Bid</small><b>${Number(bid.amount || 0).toFixed(2)} ${escapeHTML(bid.currency || "wETH")}</b></div>
        </div>
      </div>
    </article>
  `);
};

const renderAllCollections = function (collections, creators) {
  $("#collections-list").empty();
  collections.forEach((collection) => renderCollection(collection, getCreatorById(creators, collection.creator_id)));
};

const renderAllCreators = function (creators) {
  $("#creators-list").empty();
  creators.slice(0, 12).forEach((creator, index) => renderCreator(creator, index));
};

const renderAllCategories = function (categories) {
  $("#categories-list").empty();
  categories.forEach(renderCategory);
};

const renderAllNFTs = function (nfts, creators) {
  $("#nfts-list").empty();
  nfts.forEach((nft) => renderNFT(nft, getCreatorById(creators, nft.creator_id)));
};

const fetchData = async function () {
  try {
    const response = await axios.get(DATA_URL, { headers: { Accept: "application/json" } });
    const { collections = [], creators = [], categories = [], nfts = [] } = response.data || {};
    renderAllCollections(collections, creators);
    renderAllCreators(creators);
    renderAllCategories(categories);
    renderAllNFTs(nfts, creators);
  } catch (error) {
    console.error("Failed to fetch marketplace data:", error);
    showToast("Could not load marketplace data. Check public/assets/data/data.json.");
  }
};

let toastTimer;
function showToast(message) {
  const $toast = $(".toast");
  $toast.text(message).addClass("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => $toast.removeClass("show"), 3500);
}

$(async function () {
  // Mobile navigation (jQuery)
  $(".menu-toggle").on("click", function () {
    const isOpen = $(this).hasClass("is-open");
    $(this).toggleClass("is-open", !isOpen).attr("aria-expanded", String(!isOpen));
    $("#main-nav").toggleClass("open", !isOpen);
  });
  $("#main-nav a").on("click", function () {
    $(".menu-toggle").removeClass("is-open").attr("aria-expanded", "false");
    $("#main-nav").removeClass("open");
  });

  // Wallet connection demo modal
  const closeWalletModal = () => {
    $("#wallet-modal").removeClass("open").attr("aria-hidden", "true");
    $("body").removeClass("modal-open");
  };
  $(".wallet-trigger").on("click", function () {
    $("#wallet-modal").addClass("open").attr("aria-hidden", "false");
    $("body").addClass("modal-open");
  });
  $(".modal-close, .modal-ok").on("click", closeWalletModal);
  $("#wallet-modal").on("click", function (event) { if (event.target === this) closeWalletModal(); });
  $(document).on("keydown", function (event) { if (event.key === "Escape") closeWalletModal(); });

  // Newsletter forms (front-end demo only)
  $(".newsletter-form").on("submit", function (event) {
    event.preventDefault();
    const $form = $(this);
    const $input = $form.find('input[type="email"]');
    const value = String($input.val() || "").trim();
    const $feedback = $form.next(".form-feedback");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      $feedback.text("Please enter a valid email address.").css("color", "#ffaaa8");
      $input.trigger("focus");
      return;
    }
    $feedback.text("Thanks for subscribing! This demo does not send emails.").css("color", "#caa3ff");
    $form[0].reset();
  });

  // Registration using Axios + the local JSON Server API.
  $("#create-account-form").on("submit", async function (event) {
    event.preventDefault();
    const username = String($("#username").val() || "").trim();
    const email = String($("#email").val() || "").trim().toLowerCase();
    const password = String($("#password").val() || "");
    const confirmPassword = String($("#confirm-password").val() || "");
    const $feedback = $(".account-feedback");
    const $submit = $(this).find('button[type="submit"]');
    const originalText = $submit.text();
    const setError = (message) => $feedback.css("color", "#ffaaa8").text(message);

    if (username.length < 3) { setError("Username must contain at least 3 characters."); $("#username").trigger("focus"); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError("Please enter a valid email address."); $("#email").trigger("focus"); return; }
    if (password.length < 6) { setError("Password must contain at least 6 characters."); $("#password").trigger("focus"); return; }
    if (password !== confirmPassword) { setError("Passwords do not match."); $("#confirm-password").trigger("focus"); return; }

    $submit.prop("disabled", true).text("Creating account…");
    $feedback.css("color", "#bdbdbd").text("Checking the local users API…");
    try {
      const usersResponse = await axios.get(USERS_API_URL);
      const users = Array.isArray(usersResponse.data) ? usersResponse.data : [];
      const duplicate = users.some((user) => String(user.email || "").toLowerCase() === email || String(user.username || "").toLowerCase() === username.toLowerCase());
      if (duplicate) {
        setError("This username or email is already registered.");
        return;
      }
      await axios.post(USERS_API_URL, { username, email, password });
      $feedback.css("color", "#caa3ff").text("Account created successfully in the local demo API!");
      showToast("Your demo account was created.");
      this.reset();
    } catch (error) {
      console.error("Registration API error:", error);
      setError("Users API is not running. Open another terminal and run: npm run watch:users-api");
    } finally {
      $submit.prop("disabled", false).text(originalText);
    }
  });

  $(".login-demo-link").on("click", function (event) {
    event.preventDefault();
    showToast("Login is not included in this demo.");
  });

  // NFT category filter (delegated because cards are loaded from JSON).
  $(document).on("click", ".filter-pill", function () {
    const filter = $(this).data("filter");
    $(".filter-pill").removeClass("active");
    $(this).addClass("active");
    $(".nft-card").each(function () {
      const matches = filter === "all" || $(this).data("category") === filter;
      $(this).stop(true, true).toggle(matches);
    });
  });

  $(".social-links a").on("click", function (event) {
    event.preventDefault();
    showToast("Social links are placeholders in this demo.");
  });

  await fetchData();
});
