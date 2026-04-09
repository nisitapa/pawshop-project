<template>
  <div class="row mt-5">
    <div class="col-sm-12 col-md-6 col-lg-6 mb-5">
      <img src="" alt="" width="80%" />
    </div>
    <div class="col-sm-12 col-md-6 col-lg-6 mb3">
      <form @submit.prevent="handleRegister()">
        <div class="col-sm-12 col-md-10 col-lg-8">
          <div class="form-floating mb-3">
            <input
              class="form-control"
              type="email"
              id="adminEmail"
              v-model="adminEmail"
              autocomplete="off"
              required
              placeholder="Email"
            />
            <label for="adminEmail">Email</label>
          </div>
        </div>
        <div class="col-sm-12 col-md-10 col-lg-8">
          <div class="form-floating mb-3">
            <input
              class="form-control"
              type="text"
              id="adminName"
              v-model="adminName"
              required
              placeholder="ชื่อ"
            />
            <label for="adminName">ชื่อ</label>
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
              <i class="bi bi-check-lg"></i>&nbsp;สมัคร
            </button>
          </div>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "AdminRegister",
  data() {
    return {
      adminEmail: null,
      adminName: null,
      password: null,
    };
  },
  methods: {
    async handleRegister() {
      let newAdmin = {
        adminEmail: this.adminEmail,
        adminName: this.adminName,
        password: this.password,
      };
      try {
        const response = await axios.post(
          `http://localhost:3000/registerAdmin`,
          newAdmin
        );
        if (response.data.success) {
          alert("สมัครสมาชิกสำเร็จ");
          this.$router.push("/login"); // เปลี่ยนเส้นทางหลังจากสมัครสมาชิกสำเร็จ
        } else {
          alert("สมัครสมาชิกไม่สำเร็จ: " + (response.data.message || "ไม่ทราบข้อผิดพลาด"));
        }
      } catch (err) {
        console.log(err);
        alert("เกิดข้อผิดพลาด: " + (err.response ? err.response.data.message : err.message));
      }
    },
  },
};
</script>

<style>
/* เพิ่มสไตล์ตามที่ต้องการ */
</style>