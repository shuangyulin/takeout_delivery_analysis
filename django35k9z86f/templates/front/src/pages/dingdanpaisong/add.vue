<template>
	<div class="add-update-preview">
		<el-form
			class="add-update-form"
			ref="ruleForm"
			:model="ruleForm"
			:rules="rules"
			label-width="180px"
			>
			<el-form-item class="add-item" label="订单编号" prop="dingdanbianhao">
				<el-input v-model="ruleForm.dingdanbianhao" placeholder="订单编号" disabled></el-input>
			</el-form-item>
			<el-form-item class="add-item" label="美食名称" prop="meishimingcheng">
				<el-input v-model="ruleForm.meishimingcheng" 
					placeholder="美食名称" clearable :disabled=" false  ||ro.meishimingcheng"></el-input>
			</el-form-item>
			<el-form-item class="add-item" label="美食图片" v-if="type!='cross' || (type=='cross' && !ro.meishitupian)" prop="meishitupian">
				<file-upload
					tip="点击上传美食图片"
					action="file/upload"
					:limit="3"
					:multiple="true"
					:fileUrls="ruleForm.meishitupian?ruleForm.meishitupian:''"
					@change="meishitupianUploadChange"
					></file-upload>
			</el-form-item>
			<el-form-item class="add-item" v-else label="美食图片" prop="meishitupian">
				<img v-if="ruleForm.meishitupian.substring(0,4)=='http'" class="upload-img" v-bind:key="index" :src="ruleForm.meishitupian.split(',')[0]">
				<img v-else class="upload-img" v-bind:key="index" v-for="(item,index) in ruleForm.meishitupian.split(',')" :src="baseUrl+item">
			</el-form-item>
			<el-form-item class="add-item" label="用户账号" prop="yonghuzhanghao">
				<el-select  @change="yonghuzhanghaoChange" v-model="ruleForm.yonghuzhanghao" placeholder="请选择用户账号">
					<el-option
						v-for="(item,index) in yonghuzhanghaoOptions"
						:key="index"
						:label="item"
						:value="item">
					</el-option>
				</el-select>
			</el-form-item>
			<el-form-item class="add-item" label="用户姓名" prop="yonghuxingming">
				<el-input v-model="ruleForm.yonghuxingming" 
					placeholder="用户姓名" clearable :disabled=" false  ||ro.yonghuxingming"></el-input>
			</el-form-item>
			<el-form-item class="add-item" label="配送地址" prop="peisongdizhi">
				<el-input v-model="ruleForm.peisongdizhi" 
					placeholder="配送地址" clearable :disabled=" false  ||ro.peisongdizhi"></el-input>
			</el-form-item>
			<el-form-item class="add-item" label="配送时间" prop="peisongshijian">
				<el-date-picker
					:disabled=" false  ||ro.peisongshijian"
					value-format="yyyy-MM-dd HH:mm:ss"
					v-model="ruleForm.peisongshijian" 
					type="datetime"
					placeholder="配送时间">
				</el-date-picker>
			</el-form-item>
			<el-form-item class="add-item"  label="订单状态" prop="dingdanzhuangtai">
				<el-select v-model="ruleForm.dingdanzhuangtai" placeholder="请选择订单状态" :disabled=" false  ||ro.dingdanzhuangtai" >
					<el-option
						v-for="(item,index) in dingdanzhuangtaiOptions"
						:key="index"
						:label="item"
						:value="item">
					</el-option>
				</el-select>
			</el-form-item>
			<el-form-item class="add-item" label="餐厅名称" prop="cantingmingcheng">
				<el-input v-model="ruleForm.cantingmingcheng" 
					placeholder="餐厅名称" clearable :disabled=" false  ||ro.cantingmingcheng"></el-input>
			</el-form-item>
			<el-form-item class="add-item" label="配送详情" prop="peisongxiangqing">
				<el-input
					type="textarea"
					:rows="8"
					placeholder="配送详情"
					v-model="ruleForm.peisongxiangqing">
					</el-input>
			</el-form-item>

			<el-form-item class="add-btn-item">
				<el-button class="submitBtn"  type="primary" @click="onSubmit">
					<span class="icon iconfont icon-kaitongfuwu"></span>
					<span class="text">提交</span>
				</el-button>
				<el-button class="closeBtn" @click="back()">
					<span class="icon iconfont icon-shanchu1"></span>
					<span class="text">取消</span>
				</el-button>
			</el-form-item>
		</el-form>
	</div>
</template>

<script>
	export default {
		data() {
			return {
				id: '',
				baseUrl: '',
				ro:{
					dingdanbianhao : false,
					meishimingcheng : false,
					meishitupian : false,
					yonghuzhanghao : false,
					yonghuxingming : false,
					peisongdizhi : false,
					peisongshijian : false,
					dingdanzhuangtai : false,
					peisongxiangqing : false,
					cantingmingcheng : false,
					shhf : false,
				},
				type: '',
				userTableName: localStorage.getItem('UserTableName'),
				ruleForm: {
					dingdanbianhao: this.getUUID(),
					meishimingcheng: '',
					meishitupian: '',
					yonghuzhanghao: '',
					yonghuxingming: '',
					peisongdizhi: '',
					peisongshijian: '',
					dingdanzhuangtai: '派送中' ,
					peisongxiangqing: '',
					cantingmingcheng: '',
				},
				yonghuzhanghaoOptions: [],
				dingdanzhuangtaiOptions: [],


				rules: {
					dingdanbianhao: [
					],
					meishimingcheng: [
					],
					meishitupian: [
					],
					yonghuzhanghao: [
					],
					yonghuxingming: [
					],
					peisongdizhi: [
					],
					peisongshijian: [
					],
					dingdanzhuangtai: [
					],
					peisongxiangqing: [
					],
					cantingmingcheng: [
					],
					shhf: [
					],
				},
				centerType: false,
			};
		},
		computed: {



		},
		components: {
		},
		created() {
			if(this.$route.query.centerType){
				this.centerType = true
			}
			//this.bg();
			let type = this.$route.query.type ? this.$route.query.type : '';
			this.init(type);
			this.baseUrl = this.$config.baseUrl;
			this.ruleForm.peisongshijian = this.getCurDateTime()
		},
		methods: {
			getMakeZero(s) {
				return s < 10 ? '0' + s : s;
			},
			// 下载
			download(file){
				window.open(`${file}`)
			},
			// 初始化
			init(type) {
				this.type = type;
				if(type=='cross'){
					var obj = JSON.parse(localStorage.getItem('crossObj'));
					for (var o in obj){
						if(o=='dingdanbianhao'){
							this.ruleForm.dingdanbianhao = obj[o];
							this.ro.dingdanbianhao = true;
							continue;
						}
						if(o=='meishimingcheng'){
							this.ruleForm.meishimingcheng = obj[o];
							this.ro.meishimingcheng = true;
							continue;
						}
						if(o=='meishitupian'){
							this.ruleForm.meishitupian = obj[o]?obj[o].split(",")[0]:'';
							this.ro.meishitupian = true;
							continue;
						}
						if(o=='yonghuzhanghao'){
							this.ruleForm.yonghuzhanghao = obj[o];
							this.ro.yonghuzhanghao = true;
							continue;
						}
						if(o=='yonghuxingming'){
							this.ruleForm.yonghuxingming = obj[o];
							this.ro.yonghuxingming = true;
							continue;
						}
						if(o=='peisongdizhi'){
							this.ruleForm.peisongdizhi = obj[o];
							this.ro.peisongdizhi = true;
							continue;
						}
						if(o=='peisongshijian'){
							this.ruleForm.peisongshijian = obj[o];
							this.ro.peisongshijian = true;
							continue;
						}
						if(o=='dingdanzhuangtai'){
							this.ruleForm.dingdanzhuangtai = obj[o];
							this.ro.dingdanzhuangtai = true;
							continue;
						}
						if(o=='peisongxiangqing'){
							this.ruleForm.peisongxiangqing = obj[o];
							this.ro.peisongxiangqing = true;
							continue;
						}
						if(o=='cantingmingcheng'){
							this.ruleForm.cantingmingcheng = obj[o];
							this.ro.cantingmingcheng = true;
							continue;
						}
					}
				}else if(type=='edit'){
					this.info()
				}
				// 获取用户信息
				this.$http.get(this.userTableName + '/session', {emulateJSON: true}).then(res => {
					if (res.data.code == 0) {
						var json = res.data.data;
					}
				});
				this.$http.get('option/yonghu/yonghuzhanghao', {emulateJSON: true}).then(res => {
					if (res.data.code == 0) {
						this.yonghuzhanghaoOptions = res.data.data;
					}
				});
				this.dingdanzhuangtaiOptions = "已送达,派送中".split(',')

				if (localStorage.getItem('raffleType') && localStorage.getItem('raffleType') != null) {
					localStorage.removeItem('raffleType')
					setTimeout(() => {
						this.onSubmit()
					}, 300)
				}
			},
			// 下二随
			yonghuzhanghaoChange () {
				this.$http.get('follow/yonghu/yonghuzhanghao?columnValue=' + this.ruleForm.yonghuzhanghao, {emulateJSON: true}).then(res => {
					if (res.data.code == 0) {
						if(res.data.data.yonghuxingming){
							this.ruleForm.yonghuxingming = res.data.data.yonghuxingming
						}
					}
				});
			},

			// 多级联动参数
			// 多级联动参数
			info() {
				this.$http.get(`dingdanpaisong/detail/${this.$route.query.id}`, {emulateJSON: true}).then(res => {
					if (res.data.code == 0) {
						this.ruleForm = res.data.data;
					}
				});
			},
			// 提交
			async onSubmit() {
				if(this.ruleForm.dingdanbianhao){
					this.ruleForm.dingdanbianhao = String(this.ruleForm.dingdanbianhao)
				}
				if(!this.ruleForm.id) {
					delete this.ruleForm.userid
				}
				await this.$refs["ruleForm"].validate(async valid => {
					if(valid) {
						if(this.type=='cross'){
							var statusColumnName = localStorage.getItem('statusColumnName');
							var statusColumnValue = localStorage.getItem('statusColumnValue');
							if(statusColumnName && statusColumnName!='') {
								var obj = JSON.parse(localStorage.getItem('crossObj'));
								if(!statusColumnName.startsWith("[")) {
									for (var o in obj){
										if(o==statusColumnName){
											obj[o] = statusColumnValue;
										}
									}
									var table = localStorage.getItem('crossTable');
									await this.$http.post(table+'/update', obj).then(res => {});
								}
							}
						}


						await this.$http.post(`dingdanpaisong/${this.ruleForm.id?'update':this.centerType?'save':'add'}`, this.ruleForm).then(async res => {
							if (res.data.code == 0) {
								this.$message({
									message: '操作成功',
									type: 'success',
									duration: 1500,
									onClose: () => {
										this.$router.go(-1);
										
									}
								});
							} else {
								this.$message({
									message: res.data.msg,
									type: 'error',
									duration: 1500
								});
							}
						});
					}
				});
			},
			// 获取uuid
			getUUID () {
				return new Date().getTime();
			},
			// 返回
			back() {
				this.$router.go(-1);
			},
			meishitupianUploadChange(fileUrls) {
				this.ruleForm.meishitupian = fileUrls.replace(new RegExp(this.$config.baseUrl,"g"),"");
			},
		}
	};
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
	.add-update-preview {
		padding: 30px calc((100% - 1200px)/2);
		margin: 0px auto;
		background: #EDF0FA;
		width: 100%;
		position: relative;
		.add-update-form {
			border: 1px solid #44446D;
			border-radius: 0;
			padding: 40px 80px 30px 30px;
			background: #CCDAF1;
			width: 100%;
			position: relative;
			.add-item.el-form-item {
				padding: 10px;
				margin: 0 0 10px;
				background: none;
				display: inline-block;
				width: 100%;
				/deep/ .el-form-item__label {
					padding: 0 10px 0 0;
					margin: 0;
					color: #2C3657;
					font-weight: 500;
					width: 180px;
					font-size: 16px;
					line-height: 50px;
					text-align: right;
				}
				/deep/ .el-form-item__content {
					margin-left: 180px;
				}
				.el-input {
					width: 100%;
				}
				.el-input /deep/ .el-input__inner {
					border: 0px solid #BBB09B;
					border-radius: 10px;
					padding: 0 12px;
					box-shadow: 0 0 0px rgba(64, 158, 255, .5);
					outline: none;
					color: #000;
					background: #FFFFFF;
					width: 100%;
					font-size: 15px;
					line-height: 50px;
					height: 50px;
				}
				.el-input /deep/ .el-input__inner[readonly="readonly"] {
					border: 0px solid #BBB09B;
					cursor: not-allowed;
					border-radius: 10px;
					padding: 0 12px;
					box-shadow: 0 0 0px rgba(85, 85, 127, 0.5);
					outline: none;
					color: #000;
					background: #FFFFFF;
					width: 100%;
					font-size: 15px;
					height: 50px;
				}
				.el-input-number /deep/ .el-input__inner {
					text-align: left;
					border: 0px solid #BBB09B;
					border-radius: 10px;
					padding: 0 12px;
					box-shadow: 0 0 0px rgba(64, 158, 255, .5);
					outline: none;
					color: #000;
					background: #FFFFFF;
					width: 100%;
					font-size: 15px;
					line-height: 50px;
					height: 50px;
				}
				.el-input-number /deep/ .is-disabled .el-input__inner {
					text-align: left;
					border: 0px solid #BBB09B;
					cursor: not-allowed;
					border-radius: 10px;
					padding: 0 12px;
					box-shadow: 0 0 0px rgba(85, 85, 127, 0.5);
					outline: none;
					color: #000;
					background: #FFFFFF;
					width: 100%;
					font-size: 15px;
					height: 50px;
				}
				.el-input-number /deep/ .el-input-number__decrease {
					display: none;
				}
				.el-input-number /deep/ .el-input-number__increase {
					display: none;
				}
				.el-select {
					width: 100%;
				}
				.el-select /deep/ .el-input__inner {
					border: 0px solid #BBB09B;
					border-radius: 10px;
					padding: 0 10px;
					box-shadow: 0 0 0px rgba(64, 158, 255, .5);
					outline: none;
					color: #000;
					width: 100%;
					font-size: 15px;
					height: 50px;
				}
				.el-select /deep/ .is-disabled .el-input__inner {
					border: 0px solid #BBB09B;
					cursor: not-allowed;
					border-radius: 10px;
					padding: 0 10px;
					box-shadow: 0 0 0px rgba(85, 85, 127, 0.5);
					outline: none;
					color: #000;
					background: #FFFFFF;
					width: 100%;
					font-size: 15px;
					height: 50px;
				}
				.el-date-editor {
					width: 100%;
				}
				.el-date-editor /deep/ .el-input__inner {
					border: 0px solid #BBB09B;
					border-radius: 10px;
					padding: 0 10px 0 30px;
					box-shadow: 0 0 0px rgba(64, 158, 255, .5);
					outline: none;
					color: #000;
					width: 100%;
					font-size: 15px;
					height: 50px;
				}
				.el-date-editor /deep/ .el-input__inner[readonly="readonly"] {
					border: 0px solid #BBB09B;
					cursor: not-allowed;
					border-radius: 10px;
					padding: 0 10px 0 30px;
					box-shadow: 0 0 0px rgba(85, 85, 127, 0.5);
					outline: none;
					color: #000;
					background: #FFFFFF;
					width: 100%;
					font-size: 15px;
					height: 50px;
				}
				/deep/ .el-upload--picture-card {
					background: transparent;
					border: 0;
					border-radius: 0;
					width: auto;
					height: auto;
					line-height: initial;
					vertical-align: middle;
				}
				/deep/ .upload .upload-img {
					border: 0px solid #BBB09B;
					cursor: pointer;
					border-radius: 6px;
					color: #000;
					background: #FFFFFF;
					width: 150px;
					font-size: 32px;
					line-height: 60px;
					text-align: center;
					height: 60px;
				}
				/deep/ .el-upload-list .el-upload-list__item {
					border: 0px solid #BBB09B;
					cursor: pointer;
					border-radius: 6px;
					color: #000;
					background: #FFFFFF;
					width: 150px;
					font-size: 32px;
					line-height: 60px;
					text-align: center;
					height: 60px;
					font-size: 14px;
					line-height: 1.8;
				}
				/deep/ .el-upload .el-icon-plus {
					border: 0px solid #BBB09B;
					cursor: pointer;
					border-radius: 6px;
					color: #000;
					background: #FFFFFF;
					width: 150px;
					font-size: 32px;
					line-height: 60px;
					text-align: center;
					height: 60px;
				}
				/deep/ .el-upload__tip {
					color: #333;
					line-height: 1;
				}
				.el-textarea /deep/ .el-textarea__inner {
					border: 0px solid #BBB09B;
					border-radius: 10px;
					padding: 12px;
					box-shadow: 0 0 0px rgba(64, 158, 255, .5);
					outline: none;
					color: #000;
					width: 100%;
					font-size: 14px;
					height: 120px;
				}
				.el-textarea /deep/ .el-textarea__inner[readonly="readonly"] {
					border: 0px solid #BBB09B;
					cursor: not-allowed;
					border-radius: 10px;
					padding: 12px;
					box-shadow: 0 0 0px rgba(64, 158, 255, .5);
					outline: none;
					color: #000;
					background: #fff;
					width: 100%;
					font-size: 14px;
					height: 120px;
				}
				/deep/ .el-input__inner::placeholder {
					color: #999;
					font-size: 15px;
				}
				/deep/ textarea::placeholder {
					color: #999;
					font-size: 15px;
				}
				.editor {
					background-color: #fff;
					border-radius: 0;
					padding: 0;
					box-shadow: 0 0 0px rgba(75,223,201,.5);
					margin: 0;
					width: 100%;
					border-color: #ccc;
					border-width: 0;
					border-style: solid;
					height: auto;
				}
				.upload-img {
					border-radius: 10px;
					width: 100px;
					height: 100px;
				}
				.viewBtn {
					border: 0;
					cursor: pointer;
					padding: 0 10px;
					margin: 0;
					color: #44446D;
					display: inline-block;
					font-size: 14px;
					line-height: 30px;
					border-radius: 10px;
					outline: none;
					background: #FFFFFF;
					width: auto;
					height: 30px;
				}
				.viewBtn:hover {
					background: #BBB09B90;
				}
				.unviewBtn {
					border: 0;
					cursor: not-allowed;
					padding: 0 10px;
					margin: 0;
					color: #44446D;
					display: inline-block;
					font-size: 14px;
					line-height: 30px;
					border-radius: 10px;
					outline: none;
					background: #FFFFFF;
					width: auto;
					height: 30px;
				}
				.unviewBtn:hover {
					background: #AAA190;
				}
			}
			.add-btn-item {
				padding: 0;
				margin: 0;
				display: flex;
				justify-content: center;
				text-align: center;
				.submitBtn {
					border: 0;
					cursor: pointer;
					border-radius: 20px;
					padding: 0 35px;
					margin: 0 20px 0 0;
					outline: none;
					background: #44446D;
					display: inline-block;
					width: 150px;
					font-size: 14px;
					line-height: 50px;
					height: 50px;
					.icon {
						color: rgba(255, 255, 255, 1);
						display: none;
					}
					.text {
						color: rgba(255, 255, 255, 1);
					}
				}
				.submitBtn:hover {
					opacity: 0.5;
					.icon {
						color: #000;
					}
					.text {
						color: #fff;
					}
				}
				.closeBtn {
					border: 0;
					cursor: pointer;
					border-radius: 20px;
					padding: 0 35px;
					margin: 0 20px 0 0;
					outline: none;
					background: #BBB09B;
					display: inline-block;
					width: 150px;
					font-size: 14px;
					line-height: 50px;
					height: 50px;
					.icon {
						color: rgba(64, 158, 255, 1);
						display: none;
					}
					.text {
						color: #fff;
					}
				}
				.closeBtn:hover {
					opacity: 0.5;
					.icon {
						color: rgba(64, 158, 255, 0.5);
					}
					.text {
						color: #fff;
					}
				}
			}
		}
	}
	.el-date-editor.el-input {
		width: auto;
	}
</style>
