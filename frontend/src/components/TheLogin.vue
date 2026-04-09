<template>
  <div class="row mt-5">
    <div class="col-sm-12 col-md-6 col-lg-6 mb-5">
      <img src="../assets/LogoSRC.png" alt="" width="80%" />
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
          <div class="col-sm-12 col-md-6 mb-3">
            <router-link to="/register">
              <a href="#" class="btn btn-outline-danger">
                <i class="bi bi-heart-fill"></i>&nbsp;ลงทะเบียนใหม่
              </a>
            </router-link>
          </div>
          <div class="col-sm-12 col-md-6">
            <button class="btn btn-primary" type="submit" style="width: 6rem">
              <i class="bi bi-check-lg"></i>&nbsp;ตกลง
            </button>
          </div>
        </div>
      </form>
    </div>
  </div>
  <p v-if="login == true" class="alert alert-success">เข้าระบบสำเร็จ</p>
  <p v-else-if="login == false" class="alert alert-danger">เข้าระบบผิดพลาด</p>
</template>

<script>
import axios from "axios";
import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";
import { EventBus } from "../event-bus";

export default {
  name: "TheLogin",
  data() {
    return {
      loginname: null,
      password: null,
      login: null,
      token: null,
      decodedToken: null,
    };
  },
  methods: {
    async handleSubmit() {
      let admin = {
        loginname: this.loginname,
        password: this.password,
      };
      try {
        const response = await axios.post(
          `http://localhost:3000/loginAdmin`,
          admin
        );
        this.login = response.data.login;
        if (this.login) {
          this.token = response.data.token;
          Cookies.set("token", this.token);
          this.decodedToken = jwtDecode(this.token);
          EventBus.emit("login_ok");
          this.$router.push("/admin/dashboard");
        } else {
          alert(
            "เข้าระบบผิดพลาด: " +
              (response.data.message || "ไม่ทราบข้อผิดพลาด")
          );
        }
      } catch (err) {
        console.log(err);
        alert(
          "เกิดข้อผิดพลาด: " +
            (err.response ? err.response.data.message : err.message)
        );
      }
    },
  },
};
</script>

<style></style>