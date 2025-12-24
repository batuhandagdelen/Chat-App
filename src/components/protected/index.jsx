import { onAuthStateChanged } from "firebase/auth";
import React, { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { auth } from "../../firebase";
import Loader from "../loader";
import { Navigate } from "react-router-dom";
const Protected = () => {
  //oturumu açık olanın state ini tut
  const [user, setUser] = useState(undefined);

  // oturumu açık olan kullanıcının verisini al
  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      setUser(user);
    });
  }, []);

  // kullanıcı verisi yükleniyorsa loader renderla

  if (user === undefined) return <Loader />;

  // kullanıcının oturumu kapalıysa login sayfasına yönlendir
  // render sırasında yönlendirme yapmak için Navigate kullandık
  // replace ile yönlendirmeden önce bulunduğu sayfayı geçmişten sil

  if (user === null) return <Navigate to="/" replace />;

  // kullanıcının oturumu açıksa sayfayı göster

  // outlet e context propuyla giriş yapan kullanıcının verisini gönderme
  return <Outlet context={user} />;
};

export default Protected;
