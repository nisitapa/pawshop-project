<template>
  <div class="row">
    <div class="col-md-6 col-sm-12">
      <h3 class="mt-5 text-end">{{ memEmail }}</h3>
      <h5 class="text-end">{{ memName }}</h5>
    </div>
    <div class="col-md-6 col-sm-12">
      <div class="card mt-5" style="width: 18rem" v-if="imageExists">
        <img
          :src="`http://localhost:3000/img_mem/${memEmail}.jpg?timestamp=${imageTimestamp}`"
          :alt="memEmail"
        />
      </div>
      <div class="card mt-5" style="width: 18rem" v-else>
        <img
          :src="`http://localhost:3000/img_mem/default.jpg`"
          :alt="memEmail"
        />
      </div>
    </div>
  </div>
  <form @submit.prevent="uploadFile()">
    <div class="row g-3 mt-3">
      <div class="col-md-6 col-sm-12"></div>
      <div class="col-auto">
        <input
          class="form-control"
          type="file"
          required
        />
      </div>
    </div>
  </form>
</template>

<script>
import axios from "axios";

export default {
  name: "PageMember",
  data() {
    return {
      memEmail: null,
      memName: null,
      imageExists: false,
      imageTimestamp: Date.now(),
    };
  },
  mounted() {
    this.getMemberInfo();
  },
  methods: {
    async getMemberInfo() {
      try {
        const response = await axios.get(`http://localhost:3000/memberInfo`);
        this.memEmail = response.data.memEmail;
        this.memName = response.data.memName;
        this.imageExists = response.data.imageExists;
      } catch (err) {
        console.log(err);
      }
    },
    async uploadFile() {
      // ฟังก์ชันสำหรับอัปโหลดไฟล์
    },
  },
};
</script>

<style>
/* เพิ่มสไตล์ตามที่ต้องการ */
</style>