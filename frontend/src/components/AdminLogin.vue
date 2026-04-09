<template>
    <div class="row mt-5">
      <div class="col-sm-12 col-md-6 col-lg-6 mb-5">
        <img src="" alt="" width="80%" />
      </div>
      <div class="col-sm-12 col-md-6 col-lg-6 mb3">
        <form @submit.prevent="handleSubmit()">
          <div class="col-sm-12 col-md-10 col-lg-8">
            <div class="form-floating mb-3">
              <input
                class="form-control"
                type="email"
                id="loginname"
                v-model="loginname"
                autocomplete="off"
                required
                autofocus
                placeholder="loginname"
              />
              <label for="loginname">Loginname</label>
            </div>
          </div>
          <div class="col-sm-12 col-md-10 col-lg-8">
            <div class="form-floating mb-3">
              <input
                class="form-control"
                type="password"
                id="password"
                v-model="password"
                required
                placeholder="Password"
              />
              <label for="password">Password</label>
            </div>
          </div>
          <div class="row">   
            <div class="col-sm-12 col-md-6">
              <button class="btn btn-primary" type="submit" style="width: 6rem">
                <i class="bi bi-check-lg"></i>&nbsp;ตกลง
              </button>
            </div>
          </div>
        </form>
        <div class="row mt-3">
          <div class="col-sm-12 col-md-6">
            <router-link to="/admin/register">
              <button class="btn btn-secondary" style="width: 6rem">
                สมัครใหม่
              </button>
            </router-link>
          </div>
        </div>
      </div>
    </div>
    <p v-if="login == true" class="alert alert-success">เข้าระบบสำเร็จ</p>
    <p v-else-if="login == false" class="alert alert-danger">เข้าระบบผิดพลาด</p>
  </template>
  
  <script>
  import axios from "axios";
  axios.defaults.withCredentials = true;
  import Cookies from "js-cookie";
  import { jwtDecode } from "jwt-decode";
  import { EventBus } from "../event-bus";
  
  export default {
    name: "AdminLogin",
    data() {
      return {
        loginname: null,
        password: null,
        login: null,
        token: null,
        decodedToken: null,
      };
    },
    mounted() {
      this.getCookie();
    },
    methods: {
      async handleSubmit() {
        let admin = {
          loginname: this.loginname,
          password: this.password,
        };
        try {
          const response = await axios.post(
            `http://localhost:3000/admin/login`,
            admin
          );
          this.login = response.data.login;
          if (this.login) {
            Cookies.set("token", response.data.token); // เก็บโทเค็นในคุกกี้
            EventBus.emit("login_ok");
            this.$router.push("/admin/dashboard"); // เปยนเส้นทางหลังลี่จากล็อกอินสำเร็จ
          }
        } catch (err) {
          console.log(err);
        }
      },
      getCookie() {
        try {
          this.token = Cookies.get("token");
          if (this.token) {
            this.decodedToken = jwtDecode(this.token);
            if (this.decodedToken != null) this.$router.push("/admin/dashboard"); // เปลี่ยนเส้นทางหลังจากตรวจสอบโทเค็นสำเร็จ
          }
        } catch (err) {
          console.error(`fail decode token ${err}`);
        }
      },
    },
  };
  </script>
  
  <style>
  /* เพิ่มสไตล์ตามที่ต้องการ */
  </style>