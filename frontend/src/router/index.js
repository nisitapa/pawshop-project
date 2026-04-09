import { createRouter, createWebHistory } from "vue-router"
import TheHome from "@/components/TheHome.vue"
import TheLogin from "@/components/TheLogin.vue"
import TheRegister from "@/components/TheRegister.vue"
import PageMember from "../components/PageMember.vue"
import ProductShow from "../components/ProductShow.vue"
import CartShow from "../components/CartShow.vue"
import CartList from "../components/CartList.vue"
import AdminLogin from "@/components/AdminLogin.vue"
import AdminRegister from "@/components/AdminRegister.vue"

const routes = [
    {
        path: '/',
        name: 'Home',
        component: TheHome
    },
    {
        path: '/login',
        name: 'Login',
        component: TheLogin
    },
    {
        path: '/register',
        name: 'Register',
        component: TheRegister
    },
    {
        path: '/pagemember',
        name: 'PageMember',
        component: PageMember
    },
    {
        path: '/ProductShow/:pdId',
        name: 'ProductShow',
        component: ProductShow
    },
    {
        path: '/cartShow/:cartId',
        name: 'CartShow',
        component: CartShow
    },
    {
        path: '/cartList/',
        name: 'CartList',
        component: CartList
    },
    {
        path: '/adminLogin',
        name: 'AdminLogin',
        component: AdminLogin
    },
    {
        path: '/admin/register',
        name: 'AdminRegister',
        component: AdminRegister
    }
]
const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL), routes
})
export default router