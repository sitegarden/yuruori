import { db, auth, googleProvider, collection, doc, addDoc, getDoc, getDocs, setDoc, updateDoc, query, where, orderBy, limit, serverTimestamp, increment, signInWithPopup, signOut, onAuthStateChanged } from "./sdk.js";
import { escapeHtml, saveRecentPostData, validatePublicPost } from "./post-validation.js";

const clapButton = document.getElementById("clapButton");
const clapCount = document.getElementById("clapCount");
const clapResult = document.getElementById("clapResult");

const clapMessageForm = document.getElementById("clapMessageForm");
const clapName = document.getElementById("clapName");
const clapText = document.getElementById("clapText");
const clapFormStatus = document.getElementById("clapFormStatus");
const clapLogList = document.getElementById("clapLogList");

const clapCounterRef = doc(db, "siteStats", "clap");
const clapMessagesCollection = collection(db, "clapMessages");

const clapThanksMessages = [
  "拍手ありがとうございます！",
  "うれしいです。ゆるおりが少し元気になりました。",
  "ぱちぱち。今日もいい感じです。",
  "ありがとうございます。管理人がたぶん喜びます。",
  "拍手を受け取りました。よい一日を。",
  "応援感謝です。サイトをまた増築します。"
];

function getRandomClapThanksMessage() {
  const index = Math.floor(Math.random() * clapThanksMessages.length);
  return clapThanksMessages[index];
}

async function getClapTotal() {
  const snapshot = await getDoc(clapCounterRef);

  if (!snapshot.exists()) {
    await setDoc(clapCounterRef, {
      total: 0,
      updatedAt: serverTimestamp()
    });

    return 0;
  }

  const data = snapshot.data();
  return Number(data.total || 0);
}

async function renderClapCount() {
  if (!clapCount) return;

  try {
    const total = await getClapTotal();
    clapCount.textContent = String(total);
  } catch (error) {
    console.error(error);
    clapCount.textContent = "---";
  }
}

async function addClap() {
  const snapshot = await getDoc(clapCounterRef);

  if (!snapshot.exists()) {
    await setDoc(clapCounterRef, {
      total: 1,
      updatedAt: serverTimestamp()
    });

    return 1;
  }

  await updateDoc(clapCounterRef, {
    total: increment(1),
    updatedAt: serverTimestamp()
  });

  const newSnapshot = await getDoc(clapCounterRef);
  const data = newSnapshot.data();

  return Number(data.total || 0);
}

async function fetchClapLogs() {
  const clapQuery = query(
    clapMessagesCollection,
    where("visible", "==", true),
    orderBy("createdAt", "desc"),
    limit(20)
  );

  const snapshot = await getDocs(clapQuery);

  return snapshot.docs.map((doc) => {
    return {
      id: doc.id,
      ...doc.data()
    };
  });
}

function formatClapDate(value) {
  if (!value) {
    return "日時不明";
  }

  if (typeof value.toDate === "function") {
    return value.toDate().toLocaleString("ja-JP");
  }

  return String(value);
}

function renderClapItems(logs) {
  if (!clapLogList) return;

  if (logs.length === 0) {
    clapLogList.innerHTML = `<p class="empty-text">まだメッセージはありません。</p>`;
    return;
  }

  clapLogList.innerHTML = logs
    .map((log) => {
      return `
        <article class="clap-log-item">
          <div class="clap-log-head">
            <strong>${escapeHtml(log.name || "名無し")}</strong>
            <span>${escapeHtml(formatClapDate(log.createdAt))}</span>
          </div>
          <p>${escapeHtml(log.text || "")}</p>
        </article>
      `;
    })
    .join("");
}

async function renderClapLogs() {
  if (!clapLogList) return;

  clapLogList.innerHTML = `<p class="empty-text">読み込み中...</p>`;

  try {
    const logs = await fetchClapLogs();
    renderClapItems(logs);
  } catch (error) {
    console.error(error);
    clapLogList.innerHTML = `<p class="empty-text">拍手ログの読み込みに失敗しました。</p>`;
  }
}

async function addClapMessage({ name, text }) {
  await addDoc(clapMessagesCollection, {
    name,
    text,
    createdAt: serverTimestamp(),
    visible: true
  });
}

function setupClapButton() {
  if (!clapButton) return;

  renderClapCount();

  clapButton.addEventListener("click", async () => {
    clapButton.disabled = true;

    if (clapResult) {
      clapResult.textContent = "送信中...";
    }

    try {
      const total = await addClap();

      if (clapCount) {
        clapCount.textContent = String(total);
      }

      if (clapResult) {
        clapResult.textContent = getRandomClapThanksMessage();
      }

      clapButton.classList.remove("pop");
      void clapButton.offsetWidth;
      clapButton.classList.add("pop");
    } catch (error) {
      console.error(error);

      if (clapResult) {
        clapResult.textContent = "拍手の送信に失敗しました。時間を置いて試してください。";
      }
    } finally {
      clapButton.disabled = false;
    }
  });
}

function setupClapMessageForm() {
  if (!clapMessageForm) return;

  renderClapLogs();

  clapMessageForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = clapName.value.trim() || "名無し";
    const text = clapText.value.trim();

    const validation = validatePublicPost({
      type: "clap",
      name,
      message: text
    });

    if (!validation.ok) {
      if (clapFormStatus) {
        clapFormStatus.textContent = validation.message;
      }

      return;
    }

    if (clapFormStatus) {
      clapFormStatus.textContent = "送信中...";
    }

    try {
      await addClapMessage({
        name,
        text
      });

      saveRecentPostData({
        type: "clap",
        text
      });

      clapText.value = "";

      if (clapFormStatus) {
        clapFormStatus.textContent = "メッセージを送信しました。";
      }

      await renderClapLogs();
    } catch (error) {
      console.error(error);

      if (clapFormStatus) {
        clapFormStatus.textContent = "送信に失敗しました。時間を置いて試してください。";
      }
    }
  });
}

setupClapButton();
setupClapMessageForm();






export { clapMessagesCollection };
