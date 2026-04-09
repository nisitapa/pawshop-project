<template>
  <div v-for="(pd, pdId) in products" :key="pdId" class="mt-5">
    <div class="row">
      <div class="col-md-6 col-sm-12">
        <div class="card mx-auto mb-3" style="width: 18rem">
          <img
            :src="`http://localhost:3000/img_pd/${pd.pdId}.jpg`"
            alt=""
            class="rounded shadow-sm"
          />
        </div>
      </div>
      <div class="col-md-6 col-sm-12">
        <table class="table">
          <tbody>
            <tr class="table-secondary">
              <td>
                <h4>{{ pd.pdId }}</h4>
              </td>
              <td>
                <h4>{{ pd.pdName }}</h4>
              </td>
            </tr>
            <tr>
              <td><h5>ราคา</h5></td>
              <td>
                <h5>{{ pd.pdPrice }}</h5>
              </td>
            </tr>
            <tr>
              <td><h5>ยี่ห้อ</h5></td>
              <td>
                <h5>{{ pd.brand }}</h5>
              </td>
            </tr>
            <tr>
              <td><h5>รายละเอียด</h5></td>
              <td>
                <h5>{{ pd.pdRemark }}</h5>
              </td>
            </tr>
          </tbody>
        </table>
        <button class="btn btn-primary" @click="chkLogin()">
          <i class="bi bi-cart lead"></i> ใส่ตะกร้า&nbsp;
        </button>
        <button class="btn btn-warning float-end">
          <i class="bi bi-pencil-fill lead"></i> แก้ไข&nbsp;&nbsp;
        </button>
      </div>
    </div>
  </div>
</template>
   
  <script>
import axios from "axios";
axios.defaults.withCredentials = true;
import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";
import { EventBus } from "../event-bus";

export default {
  name: "ProductShow",
  data() {
    return {
      token: "",
      decodedToken: null,
      memEmail: null,
      cartId: null,
      products: [],
      id: null,
    };
  },

  mounted() {
    this.id = this.$route.params.pdId;
    axios
      .get(`http://localhost:3000/products/${this.id}`)
      .then((res) => {
        this.products = res.data;
      })
      .catch((err) => {
        console.error(err);
      });
  },
  methods: {
    async getCookie() {
      try {
        this.token = await Cookies.get("token");
        this.decodedToken = jwtDecode(this.token);
        this.memEmail = this.decodedToken.memEmail;
      } catch (err) {
        console.error(`fail decode token ${err}`);
      }
    },
    async chkLogin() {
      console.log("chkLogin");
      await this.getCookie();
      if (this.memEmail == null) {
        alert("ต้อง Login เข้าระบบก่อน");
        console.warn("ยังไม่ได้ login ");
        return false;
      }
      console.log("login แล้ว");
      await this.chkCart();
      if (this.cartId == null) {
        await this.addCart();
      }
      await this.addCartDtl();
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
        this.cartId = response.data.cartId;
        console.log(this.cartId);
      } catch (err) {
        console.log(err);
      }
    },
    async addCart() {
      console.log("addCard");
      let customer = {
        cusId: this.memEmail,
      };
      try {
        const response = await axios.post(
          `http://localhost:3000/carts/addcart`,
          customer
        );
        this.backendMessage = response.data.messageAddCart;
        this.cartId = response.data.messageAddCart;
        console.log(response.data);
      } catch (err) {
        console.log(err);
      }
    },
    async addCartDtl() {
      console.log("addCartDtl");
      let cartdtl = {
        cartId: this.cartId,
        pdId: this.id,
        pdPrice: this.products[0].pdPrice,
      };
      try {
        const response = await axios.post(
          `http://localhost:3000/carts/addcartdtl`,
          cartdtl
        );
        EventBus.emit("cartdtlOK", { id: this.cartId });
        this.backendMessage = response.data.messageAddCartDtl;
        console.log(response.data);
      } catch (err) {
        console.log(err);
      }
    },
  },
};
</script>
<style></style> 