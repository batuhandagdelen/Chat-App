import React from "react";
import { auth, provider } from "../../firebase";
import { signInWithPopup } from "firebase/auth";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
const Login = () => {
  const navigate = useNavigate();
  // login

  const handleLogin = () => {
    signInWithPopup(auth, provider)
      .then(() => {
        toast.success("Oturum Açıldı");
        navigate("/room");
      })
      .catch(() => toast.error("İşlem Başarısız Oldu"));
  };

  return (
    <div className="wrapper">
      <div className="box flex flex-col justify-center items-center gap-[50px]">
        <h1 className="text-4xl">Chat Odası</h1>
        <p className="text-gray-400">Devam Etmek İçin Giriş Yap</p>

        <button onClick={handleLogin} className="btn flex items-center gap-5">
          <img src="/google.png" alt="google" className="w-[30px]" />
          <span>Google İle Gir</span>
        </button>
      </div>
    </div>
  );
};

export default Login;
