import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import useAuth from "../../Hooks/useAuth";
import Swal from "sweetalert2";
import { Helmet } from "react-helmet-async";

const Register = () => {
  const { registerUser, profileUpdate, setLoading, setUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    const form = e.target;
    const Name = form.name.value;
    const Email = form.email.value;
    const Photo_URL = form.photo_url.value;
    const Pass = form.password.value;

    try {
      await registerUser(Email, Pass);
      await profileUpdate(Name, Photo_URL);
      await setUser(Email, Pass, Name, Photo_URL);

      await setLoading(false);

      Swal.fire({
        position: "center",
        icon: "success",
        title: "Register Successful",
        showConfirmButton: false,
        timer: 1500,
      });

      navigate(
        location?.location?.state ? location?.state?.from?.pathname : "/"
      );
    } catch (error) {
      Swal.fire({
        position: "center",
        icon: "error",
        title: error?.message,
        showConfirmButton: false,
        timer: 1500,
      });
      console.log(error.message);
    }
  };


  return null;
};

export default Register;
