import { db, auth, googleProvider, collection, doc, addDoc, getDoc, getDocs, setDoc, updateDoc, query, where, orderBy, limit, serverTimestamp, increment, signInWithPopup, signOut, onAuthStateChanged } from "./sdk.js";
import { setupSiteHeader, setupSiteFooter, setupMobileNav, setupCurrentNav } from "./layout.js";

const visitorCount = document.getElementById("visitorCount");
const todayCount = document.getElementById("todayCount");
const yesterdayCount = document.getElementById("yesterdayCount");
const counterMessage = document.getElementById("counterMessage");

const visitorCounterRef = doc(db, "siteStats", "visitors");

const VISITOR_SESSION_KEY = "yuruoriVisitorCountedSession";

function getTodayString() {
  const now = new Date();

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const date = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${date}`;
}

function getYesterdayString() {
  const now = new Date();
  now.setDate(now.getDate() - 1);

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const date = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${date}`;
}

function formatCounterNumber(number) {
  return String(number).padStart(6, "0");
}

function getCounterMessage(total) {
  if (total === 1) {
    return "初めての訪問者です。ようこそ！";
  }

  if (total % 1000 === 0) {
    return "すごいキリ番です。記念にスクショしてもいいかも。";
  }

  if (total % 100 === 0) {
    return "キリ番です。ちょっと嬉しい。";
  }

  if (total % 111 === 0) {
    return "ゾロ目っぽい番号です。いい感じ。";
  }

  if (String(total).endsWith("777")) {
    return "ラッキーセブンです。今日は運がいいかも。";
  }

  return "ようこそ、ゆるおりへ。";
}

async function createVisitorCounterIfNeeded() {
  const snapshot = await getDoc(visitorCounterRef);

  if (snapshot.exists()) {
    return snapshot.data();
  }

  const today = getTodayString();

  const initialData = {
    total: 0,
    today: 0,
    yesterday: 0,
    currentDate: today,
    updatedAt: serverTimestamp()
  };

  await setDoc(visitorCounterRef, initialData);

  return initialData;
}

async function getVisitorCounterData() {
  const data = await createVisitorCounterIfNeeded();

  const today = getTodayString();

  if (data.currentDate === today) {
    return data;
  }

  const yesterdayValue = Number(data.today || 0);

  await updateDoc(visitorCounterRef, {
    today: 0,
    yesterday: yesterdayValue,
    currentDate: today,
    updatedAt: serverTimestamp()
  });

  const newSnapshot = await getDoc(visitorCounterRef);

  if (!newSnapshot.exists()) {
    return {
      total: 0,
      today: 0,
      yesterday: 0,
      currentDate: today
    };
  }

  return newSnapshot.data();
}

async function countVisitorOncePerSession() {
  const today = getTodayString();
  const sessionValue = sessionStorage.getItem(VISITOR_SESSION_KEY);

  if (sessionValue === today) {
    return getVisitorCounterData();
  }

  let data = await getVisitorCounterData();

  await updateDoc(visitorCounterRef, {
    total: increment(1),
    today: increment(1),
    updatedAt: serverTimestamp()
  });

  sessionStorage.setItem(VISITOR_SESSION_KEY, today);

  const updatedSnapshot = await getDoc(visitorCounterRef);

  if (!updatedSnapshot.exists()) {
    return data;
  }

  return updatedSnapshot.data();
}

function renderVisitorCounterData(data) {
  const total = Number(data.total || 0);
  const todayTotal = Number(data.today || 0);
  const yesterdayTotal = Number(data.yesterday || 0);

  if (visitorCount) {
    visitorCount.textContent = formatCounterNumber(total);
  }

  if (todayCount) {
    todayCount.textContent = String(todayTotal);
  }

  if (yesterdayCount) {
    yesterdayCount.textContent = String(yesterdayTotal);
  }

  if (counterMessage) {
    counterMessage.textContent = getCounterMessage(total);
  }
}

async function setupVisitorCounter() {
  if (!visitorCount) return;

  visitorCount.textContent = "------";

  if (todayCount) {
    todayCount.textContent = "---";
  }

  if (yesterdayCount) {
    yesterdayCount.textContent = "---";
  }

  if (counterMessage) {
    counterMessage.textContent = "カウンターを読み込み中...";
  }

  try {
    const data = await countVisitorOncePerSession();
    renderVisitorCounterData(data);
  } catch (error) {
    console.error(error);

    if (counterMessage) {
      counterMessage.textContent = "カウンターの読み込みに失敗しました。";
    }
  }
}

setupSiteHeader();
setupSiteFooter();
setupMobileNav();
setupCurrentNav();

setupVisitorCounter();




