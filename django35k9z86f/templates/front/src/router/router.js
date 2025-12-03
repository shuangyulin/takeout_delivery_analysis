import VueRouter from 'vue-router'
//引入组件
import Index from '../pages'
import Home from '../pages/home/home'
import Login from '../pages/login/login'
import Register from '../pages/register/register'
import Center from '../pages/center/center'
import Storeup from '../pages/storeup/list'
import AddrList from '../pages/shop-address/list'
import AddrAdd from '../pages/shop-address/addOrUpdate'
import Order from '../pages/shop-order/list'
import OrderConfirm from '../pages/shop-order/confirm'
import Cart from '../pages/shop-cart/list'
import News from '../pages/news/news-list'
import NewsDetail from '../pages/news/news-detail'
import payList from '../pages/pay'

import yonghuList from '../pages/yonghu/list'
import yonghuDetail from '../pages/yonghu/detail'
import yonghuAdd from '../pages/yonghu/add'
import meishifenleiList from '../pages/meishifenlei/list'
import meishifenleiDetail from '../pages/meishifenlei/detail'
import meishifenleiAdd from '../pages/meishifenlei/add'
import meishixinxiList from '../pages/meishixinxi/list'
import meishixinxiDetail from '../pages/meishixinxi/detail'
import meishixinxiAdd from '../pages/meishixinxi/add'
import dingdanpaisongList from '../pages/dingdanpaisong/list'
import dingdanpaisongDetail from '../pages/dingdanpaisong/detail'
import dingdanpaisongAdd from '../pages/dingdanpaisong/add'
import meishiinfoList from '../pages/meishiinfo/list'
import meishiinfoDetail from '../pages/meishiinfo/detail'
import meishiinfoAdd from '../pages/meishiinfo/add'
import chargerecordList from '../pages/chargerecord/list'
import chargerecordDetail from '../pages/chargerecord/detail'
import chargerecordAdd from '../pages/chargerecord/add'
import newstypeList from '../pages/newstype/list'
import newstypeDetail from '../pages/newstype/detail'
import newstypeAdd from '../pages/newstype/add'
import discussmeishixinxiList from '../pages/discussmeishixinxi/list'
import discussmeishixinxiDetail from '../pages/discussmeishixinxi/detail'
import discussmeishixinxiAdd from '../pages/discussmeishixinxi/add'

const originalPush = VueRouter.prototype.push
VueRouter.prototype.push = function push(location) {
	return originalPush.call(this, location).catch(err => err)
}

//配置路由
export default new VueRouter({
	routes:[
		{
      path: '/',
      redirect: '/index/home'
    },
		{
			path: '/index',
			component: Index,
			children:[
				{
					path: 'home',
					component: Home
				},
				{
					path: 'center',
					component: Center,
				},
				{
					path: 'pay',
					component: payList,
				},
				{
					path: 'storeup',
					component: Storeup
				},
                {
                    path: 'shop-address/list',
                    component: AddrList
                },
                {
                    path: 'shop-address/addOrUpdate',
                    component: AddrAdd
                },
				{
					path: 'shop-order/order',
					component: Order
				},
				{
					path: 'cart',
					component: Cart
				},
				{
					path: 'shop-order/orderConfirm',
					component: OrderConfirm
				},
				{
					path: 'news',
					component: News
				},
				{
					path: 'newsDetail',
					component: NewsDetail
				},
				{
					path: 'yonghu',
					component: yonghuList
				},
				{
					path: 'yonghuDetail',
					component: yonghuDetail
				},
				{
					path: 'yonghuAdd',
					component: yonghuAdd
				},
				{
					path: 'meishifenlei',
					component: meishifenleiList
				},
				{
					path: 'meishifenleiDetail',
					component: meishifenleiDetail
				},
				{
					path: 'meishifenleiAdd',
					component: meishifenleiAdd
				},
				{
					path: 'meishixinxi',
					component: meishixinxiList
				},
				{
					path: 'meishixinxiDetail',
					component: meishixinxiDetail
				},
				{
					path: 'meishixinxiAdd',
					component: meishixinxiAdd
				},
				{
					path: 'dingdanpaisong',
					component: dingdanpaisongList
				},
				{
					path: 'dingdanpaisongDetail',
					component: dingdanpaisongDetail
				},
				{
					path: 'dingdanpaisongAdd',
					component: dingdanpaisongAdd
				},
				{
					path: 'meishiinfo',
					component: meishiinfoList
				},
				{
					path: 'meishiinfoDetail',
					component: meishiinfoDetail
				},
				{
					path: 'meishiinfoAdd',
					component: meishiinfoAdd
				},
				{
					path: 'chargerecord',
					component: chargerecordList
				},
				{
					path: 'chargerecordDetail',
					component: chargerecordDetail
				},
				{
					path: 'chargerecordAdd',
					component: chargerecordAdd
				},
				{
					path: 'newstype',
					component: newstypeList
				},
				{
					path: 'newstypeDetail',
					component: newstypeDetail
				},
				{
					path: 'newstypeAdd',
					component: newstypeAdd
				},
				{
					path: 'discussmeishixinxi',
					component: discussmeishixinxiList
				},
				{
					path: 'discussmeishixinxiDetail',
					component: discussmeishixinxiDetail
				},
				{
					path: 'discussmeishixinxiAdd',
					component: discussmeishixinxiAdd
				},
			]
		},
		{
			path: '/login',
			component: Login
		},
		{
			path: '/register',
			component: Register
		},
	]
})
