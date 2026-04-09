<template>
  <nav class="navbar navbar-expand-lg custom-navbar">
    <div class="container-fluid ms-4">
      <a class="navbar-brand ms-auto custom-font" href="#">Paw Shop</a>
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item me-3">
            <router-link to="/" style="text-decoration: none">
              <div class="nav-link custom-font">Home</div>
            </router-link>
          </li>
          <li class="nav-item" v-if="decodedToken != null">
            <router-link to="/pagemember" style="text-decoration: none">
              <div class="nav-link fw-bold custom-font">{{ memName }}</div>
            </router-link>
          </li>
          <li class="nav-item me-3" v-if="decodedToken == null">
            <router-link to="/login" style="text-decoration: none">
              <div class="nav-link custom-font">Login</div>
            </router-link>
          </li>
        </ul>
        <ul class="navbar-nav ms-auto" v-if="decodedToken != null">
          <li class="nav-item">
            <router-link to="/cartlist" style="text-decoration: none">
              <div class="nav-link fw-bold custom-font">ShowCart</div>
            </router-link>
          </li>
          <li class="nav-item pe-3">
            <CartInfo />
          </li>
          <li class="nav-item">
            <a href="#" @click="memLogout()" style="text-decoration: none">
              <div class="nav-link fw-bold custom-font">ลงชื่อออก</div>
            </a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script>
import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";
import axios from "axios";
import CartInfo from "./CartInfo.vue";
import { EventBus } from "../event-bus";

axios.defaults.withCredentials = true;

export default {
  name: "MainMenu",
  components: {
    CartInfo,
  },
  data() {
    return {
      token: "",
      decodedToken: null,
      memEmail: null,
      memName: null,
      dutyId: null,
      login: false,
    };
  },
  mounted() {
    this.getCookie();
    EventBus.on("login_ok", () => {
      this.getCookie();
    });
  },
  methods: {
    getCookie() {
      try {
        this.token = Cookies.get("token");
        if (this.token) {
          this.decodedToken = jwtDecode(this.token);
          console.log("MainMenu-->", this.decodedToken);
          this.memEmail = this.decodedToken.adminEmail;
          this.memName = this.decodedToken.adminName;
          this.dutyId = this.decodedToken.dutyId;
        } else {
          this.decodedToken = null;
        }
      } catch (err) {
        console.error(`fail decode token ${err}`);
        this.decodedToken = null;
      }
    },
    async memLogout() {
      const cf = window.confirm("ต้องการออกจากระบบ?");
      if (cf) {
        try {
          const response = await axios.get(`http://localhost:3000/logoutAdmin`);
          this.login = response.data.login;
          if (!this.login) {
            this.getCookie();
            this.$router.push("/");
          }
        } catch (err) {
          console.log(err);
        }
      }
    },
    async chkCart() {
      console.log("chkCart");
      let members = {
        memEmail: this.memEmail,
      };
      try {
        const response = await axios.post(
          `http://localhost:3000/carts/chkcart`,
          members
        );
        let cartId = response.data.cartId;

        EventBus.emit("cartdtlOK", { id: cartId });
        console.log("---" + cartId);
      } catch (err) {
        console.log(err);
      }
    },
  },
};
</script>

<style>
.custom-font {
  font-family: "Playwrite IT Moderna", cursive;
  font-weight: 600;
  color: #FFF7F1;
}

.custom-font:hover {
  color: #FFE4C9;
}

.custom-navbar {
  background-color: #eaafb7;
  height: 80px;
}

.navbar-nav {
  font-family: "Playwrite IT Moderna", cursive;
}
</style>