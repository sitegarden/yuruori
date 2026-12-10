import { db, auth, googleProvider, collection, doc, addDoc, getDoc, getDocs, setDoc, updateDoc, query, where, orderBy, limit, serverTimestamp, increment, signInWithPopup, signOut, onAuthStateChanged } from "./sdk.js";
import { escapeHtml, saveRecentPostData, validatePublicPost } from "./post-validation.js";

const guestbookForm = document.getElementById("guestbookForm");
const guestName = document.getElementById("guestName");
const guestSite = document.getElementById("guestSite");
const guestMessage = document.getElementById("guestMessage");
const guestbookStatus = document.getElementById("guestbookStatus");
const guestbookList = document.getElementById("guestbookList");

const guestbookCollection = collection(db, "guestbook");

function isValidUrl(url) {
  if (!url) return true;

  try {
    const parsedUrl = new URL(url);
    return parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:";
  } catch (error) {
    return false;
  }
}

function formatGuestbookDate(value) {
  if (!value) {
    return "日時不明";
  }

  if (typeof value.toDate === "function") {
    return value.toDate().toLocaleString("ja-JP");
  }

  return String(value);
}

async function fetchGuestbookLogs() {
  const guestbookQuery = query(
    guestbookCollection,
    where("visible", "==", true),
    orderBy("createdAt", "desc"),
    limit(30)
  );

  const snapshot = await getDocs(guestbookQuery);

  return snapshot.docs.map((doc) => {
    return {
      id: doc.id,
      ...doc.data()
    };
  });
}
function renderGuestbookItems(logs) {
  if (!guestbookList) return;

  if (logs.length === 0) {
    guestbookList.innerHTML = `<p class="empty-text">まだ足あとはありません。</p>`;
    return;
  }

  guestbookList.innerHTML = logs
    .map((log) => {
      const siteHtml = log.site
        ? `<a href="${escapeHtml(log.site)}" target="_blank" rel="noopener noreferrer">サイト</a>`
        : `<span>サイトなし</span>`;

      return `
        <article class="guestbook-item">
          <div class="guestbook-head">
            <strong>${escapeHtml(log.name || "名無し")}</strong>
            <time>${escapeHtml(formatGuestbookDate(log.createdAt))}</time>
          </div>

          <p>${escapeHtml(log.message || "")}</p>

          <div class="guestbook-site">
            ${siteHtml}
          </div>
        </article>
      `;
    })
    .join("");
}

async function renderGuestbookLogs() {
  if (!guestbookList) return;

  guestbookList.innerHTML = `<p class="empty-text">読み込み中...</p>`;

  try {
    const logs = await fetchGuestbookLogs();
    renderGuestbookItems(logs);
  } catch (error) {
    console.error(error);
    guestbookList.innerHTML = `<p class="empty-text">足あと帳の読み込みに失敗しました。</p>`;
  }
}

async function addGuestbookLog({ name, site, message }) {
  await addDoc(guestbookCollection, {
    name,
    site,
    message,
    createdAt: serverTimestamp(),
    page: "guestbook",
    visible: true
  });
}











function setupGuestbook() {
  if (!guestbookForm) return;

  renderGuestbookLogs();

  guestbookForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = guestName.value.trim() || "名無し";
    const site = guestSite.value.trim();
    const message = guestMessage.value.trim();

    const validation = validatePublicPost({
      type: "guestbook",
      name,
      message,
      site
    });

    if (!validation.ok) {
      if (guestbookStatus) {
        guestbookStatus.textContent = validation.message;
      }

      return;
    }

    if (!isValidUrl(site)) {
      if (guestbookStatus) {
        guestbookStatus.textContent = "URLは http:// または https:// から入力してください。";
      }

      return;
    }

    if (guestbookStatus) {
      guestbookStatus.textContent = "送信中...";
    }

    try {
      await addGuestbookLog({
        name,
        site,
        message
      });

      saveRecentPostData({
        type: "guestbook",
        text: message
      });

      guestMessage.value = "";

      if (guestbookStatus) {
        guestbookStatus.textContent = "足あとを残しました。";
      }

      await renderGuestbookLogs();
    } catch (error) {
      console.error(error);

      if (guestbookStatus) {
        guestbookStatus.textContent = "送信に失敗しました。時間を置いて試してください。";
      }
    }
  });
}
setupGuestbook();



export { guestbookCollection };
