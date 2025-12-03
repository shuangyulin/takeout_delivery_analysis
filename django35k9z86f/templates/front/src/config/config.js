export default {
	baseUrl: 'http://localhost:8080/django35k9z86f/',
	name: '/django35k9z86f',
	indexNav: [
		{
			name: '美食信息',
			url: '/index/meishixinxi',
		},
		{
			name: '美食数据',
			url: '/index/meishiinfo',
		},
		{
			name: '公告资讯',
			url: '/index/news'
		},
	],
	cateList: [
		{
			name: '公告资讯',
			refTable: 'newstype',
			refColumn: 'typename',
		},
	]
}
