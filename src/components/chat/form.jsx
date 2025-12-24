import EmojiPicker from "emoji-picker-react";
import React, { useRef, useState } from "react";
import { db } from "../../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
const Form = ({ user, room }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [text, setText] = useState("");
  const inputRef = useRef(null);

  const handleEmojiClick = (e) => {
    if (inputRef.current) {
      // inputta imleçle yapılan seçimin başlangıcı

      const start = inputRef.current.selectionStart;

      // inputta imleçle yapılan seçimin sonu

      const end = inputRef.current.selectionEnd;

      // seçili alana emojiyi ekleme

      setText(
        (prev) => prev.substring(0, start) + e.emoji + prev.substring(end)
      );
    }
  };

  // veriyi koleksiyona  ekleme

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!text.trim()) return;

    // veriyi kaydedeceğimiz koleksiyonun referansını alma

    const collectionRef = collection(db, "messages");

    //temizle

    setText("");
    setIsOpen(false);

    // mesajı koleksiyona kaydet
    await addDoc(collectionRef, {
      text: text.trim(),
      room,
      author: {
        name: user.displayName,
        id: user.uid,
        photo: user.photoURL,
      },
      createdAt: serverTimestamp(),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-5 border border-gray-200 shadow-lg flex justify-center gap-3"
    >
      <input
        ref={inputRef}
        value={text}
        type="text"
        placeholder="mesaj giriniz"
        className="border border-gray-200 shadow-sm p-2 px-3 rounded-md w-1/2"
        onChange={(e) => setText(e.target.value)}
      />

      <div className="relative">
        <div className="absolute top-[-470px] left-[-140px]">
          <EmojiPicker open={isOpen} onEmojiClick={handleEmojiClick} />
        </div>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="btn text-base"
        >
          😃
        </button>
      </div>
      <button
        type="submit"
        className="btn bg-black text-white disabled:brigtness-75"
      >
        Gönder
      </button>
    </form>
  );
};

export default Form;
