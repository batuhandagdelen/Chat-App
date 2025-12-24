import React, { useEffect, useState, useRef } from "react";
import {
  collection,
  onSnapshot,
  query,
  where,
  orderBy,
} from "firebase/firestore";
import { db, auth } from "../../firebase";
import Message from "./message";
import Arrow from "./arrow";

const List = ({ room }) => {
  const [messages, setMessages] = useState([]);
  const [isAtBottom, setIsAtBottom] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);
  const audioRef = useRef(new Audio("/notify.mp3"));
  const lastMessageRef = useRef(null);
  const prevMessagesLength = useRef(0);

  // veritabanından mesajları al
  useEffect(() => {
    // abone olunan koleksiyonun referansını alma
    const collectionRef = collection(db, "messages");

    // kullanıcının bulundğu odadaki mesajları filtrele ve tarihe göre sırala
    const q = query(
      collectionRef,
      where("room", "==", room),
      orderBy("createdAt", "asc")
    );

    // koleksiyona abone ol ve her değiştigince güncel dökümanları al

    const unsub = onSnapshot(q, (snapshot) => {
      // mesajları geçici olarak bir dizide tut

      const temp = [];

      // her belgenin içerisindeki dataya erişip diziye aktarma
      snapshot.forEach((doc) => temp.push(doc.data()));

      setMessages(temp);
    });

    // kullanıcı sayfadan ayrılınca abonelikleri durdur

    return () => unsub();
  }, []);

  //her yeni mesaj geldiğinde çalıştır

  useEffect(() => {
    if (messages.length > 1) {
      // gönderilen son mesaja eriş
      const lastMsg = messages.at(-1);

      // kullanıcı yukarıdayken yeni mesaj gelirse

      if (messages.length > prevMessagesLength.current && !isAtBottom) {
        if (lastMsg.author.id !== auth.currentUser.uid) {
          setUnreadCount((prev) => prev + 1);
        }
      }

      // toplam mesaj sayısını referansa aktar

      prevMessagesLength.current = messages.length;

      // eğer son mesaj atan aktif kullanıcıysa son mesaja odaklan
      if (lastMsg.author.id === auth.currentUser.uid) {
        scrollToBottom();
      } else if (isAtBottom) {
        // eğer son mesajı başka kullanıcı attıysa ve bende en aşağıdaysam son mesaja odaklan
        scrollToBottom();
      }
      playSound();
    }
  }, [messages]);

  // kaydırma anında çalışacak fonksiyon

  const handleScroll = (e) => {
    const { scrollTop, clientHeight, scrollHeight } = e.target;

    // kullanıcı sayfanın en altından 150 px üstünde mi?

    setIsAtBottom(scrollTop + clientHeight >= scrollHeight - 150);
  };

  // en aşagıya kaydırma
  const scrollToBottom = () => {
    lastMessageRef.current.scrollIntoView();
    setUnreadCount(0);
  };

  // bildirim sesini oynatma

  const playSound = () => {
    audioRef.current.currentTime = 0;
    audioRef.current.play();
  };

  return (
    <main
      onScroll={handleScroll}
      className="flex-1 p-3 flex flex-col gap-3 w-full overflow-y-auto overflow-x- relative"
    >
      {messages.length < 1 ? (
        <div className="h-full grid place-items-center text-zinc-400">
          <p>Sohbete İlk Mesajı Gönderin</p>
        </div>
      ) : (
        messages.map((i, key) => <Message item={i} key={key} />)
      )}

      <div ref={lastMessageRef} />

      <Arrow
        isAtBottom={isAtBottom}
        scrollToBottom={scrollToBottom}
        unreadCount={unreadCount}
      />
    </main>
  );
};

export default List;
