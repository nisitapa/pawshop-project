<template>
  <form @submit.prevent="searchProduct()">
    <div class="row align-items-center">
      <div class="col-12 text-center">
        <div class="h1 custom-font text-pink no-hover">Caring for Your Furry Friends</div>
      </div>
      <div class="col-12 d-flex justify-content-center mt-3">
        <input type="text" class="form-control custom-input me-2" v-model="stext" style="max-width: 300px;" />
        <button class="btn custom-button" type="submit" @click="searchProduct()">
          search
        </button>
      </div>
    </div>
  </form>
  <div class="row">
    <div
      v-for="(pd, pdId) in products"
      :key="pdId"
      class="col-lg-4 col-md-6 col-sm-12"
    >
      <div class="card mt-3" style="width: 18rem; background-color: #eeeeee">
        <img
          :src="`http://localhost:3000/img_pd/${pd.pdId}.jpg`"
          class="card-img-top p-2"
          alt=""
        />
        <div class="card-body">
          <h5 class="card-title">{{ pd.pdName }}</h5>
          <p class="card-text">{{ pd.pdPrice }}</p>
          <router-link
            :to="{ name: 'ProductShow', params: { pdId: pd.pdId } }"
            style="text-decoration: none"
          >
            <div class="btn btn-primary">ดูรายละเอียด</div>
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";
export default {
  name: "PageProduct",
  data() {
    return {
      products: [],
      stext: "",
    };
  },
  mounted() {
    axios
      .get(`http://localhost:3000/products/ten`)
      .then((res) => {
        this.products = res.data;
      })
      .catch((err) => console.log(err.message));
  },
  methods: {
    searchProduct() {
      axios
        .get(`http://localhost:3000/products/search/${this.stext}`)
        .then((res) => {
          this.products = res.data;
        })
        .catch((err) => console.log(err.message));
    },
  },
};
</script>

<style>
.custom-font {
  font-family: "Playwrite IT Moderna", cursive;
  font-weight: 600; 
  color: #FFF7F1; /* สีปกติ */
}

.custom-navbar {
  background-color: #eaafb7; /* เปลี่ยนสีตามที่ต้องการ */
  height: 80px; /* เพิ่มความสูงตามที่ต้องการ */
}

.text-pink {
  color: #eaafb7; /* สีชมพูเหมือนบาร์บน */
}

.no-hover {
  pointer-events: none; /* ป้องกันการเปลี่ยนสีเมื่อโฮเวอร์ */
}

.custom-input {
  border: 2px solid #eaafb7; /* กรอบสีชมพู */
  background-color: #FFF7F1; /* ด้านในสีครีม */
  color: #eaafb7; /* สีข้อความ */
}

.custom-button {
  background-color: #eaafb7; /* สีพื้นหลังปุ่มสีชมพู */
  color: #FFF7F1; /* สีข้อความในปุ่มสีครีม */
  border: none; /* ไม่มีกรอบ */
}

.custom-button:hover {
  background-color: #d48b96; /* สีพื้นหลังปุ่มเมื่อโฮเวอร์ */
  color: #FFF7F1; /* สีข้อความในปุ่มเมื่อโฮเวอร์ */
}
</style>