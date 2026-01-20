<template>
	<view class="page">
		<view class="header">
			<!-- 顶部导航 -->
			<view class="nav-bar">
				<view class="nav-logo">
					<image src="/static/logo.png" />
				</view>
				<view class="nav-menu">
					<text :class="current == 0 ? 'nav-item active' : 'nav-item'" @click="goSection('home')">{{
						$t('nav.home') }}</text>
					<text :class="current == 1 ? 'nav-item active' : 'nav-item'" @click="goSection('product')">{{
						$t('nav.product') }}</text>
					<text :class="current == 2 ? 'nav-item active' : 'nav-item'" @click="goSection('contact')">{{
						$t('nav.contact') }}</text>
				</view>
				<view class="nav-menu">
					<text class="nav-item" @click="showLanguagePicker">{{ type[currentLang] }}</text>
				</view>
			</view>
			<!-- 主视觉区域 -->
			<view class="hero">
				<swiper :indicator-dots="true" :autoplay="true" class="swiper" indicator-color="#666566"
					indicator-active-color="#666566">
					<swiper-item class="swiper-item">
						<view class="xi">
							<view>{{ $t('hero.slide1.line1') }}</view>
							<view>{{ $t('hero.slide1.line2') }}</view>
							<view>{{ $t('hero.slide1.line3') }}</view>
						</view>
					</swiper-item>
					<swiper-item class="swiper-item">
						<view class="xi">
							<view>{{ $t('hero.slide2.line1') }}</view>
							<view>{{ $t('hero.slide2.line2') }}</view>
							<view>{{ $t('hero.slide2.line3') }}</view>
							<view>{{ $t('hero.slide2.line4') }}</view>
						</view>
					</swiper-item>
					<swiper-item class="swiper-item">
						<view class="xi">
							<view>{{ $t('hero.slide3.line1') }}</view>
							<view>{{ $t('hero.slide3.line2') }}</view>
							<view>{{ $t('hero.slide3.line3') }}</view>
							<view>{{ $t('hero.slide3.line4') }}</view>
						</view>
					</swiper-item>
					<swiper-item class="swiper-item">
						<view class="xi">
							<view>{{ $t('hero.slide4.line1') }}</view>
							<view>{{ $t('hero.slide4.line2') }}</view>
							<view>{{ $t('hero.slide4.line3') }}</view>
							<view>{{ $t('hero.slide4.line4') }}</view>
						</view>
					</swiper-item>

				</swiper>
			</view>
		</view>
		<!-- 产品区域 -->
		<view class="section">
			<view class="section-left">
				<view class="section-produce">{{ $t('product.title') }}</view>
				<view class="section-products">
					<view style="font-weight: 400;font-size: 28rpx;">CrushCheck</view>
					<view>X mate</view>
					<view>{{ $t('product.list.kuaishuati') }}</view>
					<view>GIG recommend Center</view>
				</view>
			</view>
			<view class="section-right">
				<view>
					<image class="CrushCheck" src="/static/CrushCheck.png" />
				</view>
				<view class="seletion-right-title" @click="goSection('about')">
					<view>CrushCheck</view>
					<image src="/static/back.png" />
				</view>
				<view class="section-right-desc">
					<view>{{ $t('product.crushCheck.desc1') }}</view>
					<view>{{ $t('product.crushCheck.desc2') }}</view>
				</view>
			</view>
		</view>

		<!-- 联系我们 -->
		<view class="footer">
			<view class="footer-title">{{ $t('contact.title') }}</view>
			<view class="t1">{{ $t('contact.desc1') }}</view>
			<view class="t1">{{ $t('contact.desc2') }}</view>
			<view class="t1">{{ $t('contact.desc3') }}</view>
			<view class="connect-form">
				<view class="wuhu">
					<view class="form-item">
						<image src="/static/user.png" mode="scaleToFill" />
						<input type="text" :placeholder="$t('contact.form.namePlaceholder')" :disabled="true">
					</view>
					<view class="form-item">
						<input type="text" :placeholder="$t('contact.form.productPlaceholder')" :disabled="true" />
					</view>
				</view>
				<view class="form-item">
					<image src="/static/email.png" mode="scaleToFill" />
					<input type="text" :placeholder="$t('contact.form.emailPlaceholder')" v-model="email">
				</view>
				<view class="wuhu">
					<view class="form-item">
						<image src="/static/phone.png" mode="scaleToFill" />
						<input type="text" :placeholder="$t('contact.form.phonePlaceholder')" v-model="phone">
					</view>
					<view class="send" @click="sendToEmail"> <text>{{ $t('contact.form.sendBtn') }}</text>
						<image src="/static/send.png" />
					</view>
				</view>

			</view>
		</view>
		<view class="bottom-footer">
			<view class="bottom-footer-top">
				<view class="logo">
					<image src="/static/logo.png" />
				</view>
				<view class="bottom-desc">
					<view>{{ $t('footer.desc1') }}</view>
					<view>{{ $t('footer.desc2') }}</view>
				</view>
			</view>
			<view style="font-size:24rpx;color:#888;margin:20rpx 0 10rpx 0;">
				<text style="text-decoration:underline;" @click="goBeian">{{ $t('beian') }}辽ICP备2025067883号</text>
			</view>
		</view>

	</view>
</template>

<script>
import { setLocale, getLocale, t } from '../../i18n'

export default {
	data() {
		return {
			currentLang: getLocale() || 'zh',
			type: {
				'zh': '简体中文',
				'en': 'English',
				'es': 'Español',
				'pt': 'Português',
				'ja': '日本語',
				'ko': '한국어'
			},
			email: '',
			phone: '',
			current: 0,
			scrollTop: 0
		}
	},
	onPageScroll(options) {
        this.scrollTop = options.scrollTop;
    if (this.scrollTop > 300) {
      this.current = 1;
    } else if (this.scrollTop > 600) {
      this.current = 2;
    } else {
      this.current = 0;
    }
  },
	methods: {
		sendToEmail() {
			const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
			if (!emailRegex.test(this.email)) {
				uni.showToast({
					title: this.$t('email.tips.invalidEmail'), // 无效邮箱提示
					icon: 'none',
					duration: 3000
				});
				return;
			}
			try {
				const emailParams = {
					to: 'yangborandesign@gmail.com',
					cc: 'cc@example.com',               // 不需要就留空字符串 ''
					subject: this.$t('email.subject', { product: 'CrushCheck' }), // 邮件主题
					body: this.$t('email.body', {        // 邮件正文（带变量）
						date: new Date().toLocaleString(),
						phone: this.phone,
						email: this.email
					})
				};
				const mailtoUrl =
					`mailto:${emailParams.to}` +
					`?cc=${encodeURIComponent(emailParams.cc)}` +
					`&subject=${encodeURIComponent(emailParams.subject)}` +
					`&body=${encodeURIComponent(emailParams.body)}`;
				const link = document.createElement('a');
				link.href = mailtoUrl;
				link.style.display = 'none';
				document.body.appendChild(link);
				link.click();
				document.body.removeChild(link);

			} catch (error) {
				// 异常处理：无邮箱客户端时提示用户
				uni.showToast({
					title: this.$t('email.tips.noEmailClient'), // 无邮箱客户端提示
					icon: 'none',
					duration: 3000
				});
				console.error('邮件唤起失败：', error);
			}
		},
		goSection(type) {
			if (type === 'home') {
				uni.pageScrollTo({
					scrollTop: 0,
					duration: 300
				})
				this.current = 0
			} else if (type === 'contact') {
				uni.pageScrollTo({
					selector: '.footer',
					duration: 300
				})
				this.current = 2
			} else if (type === 'product') {
				uni.pageScrollTo({
					selector: '.section',
					duration: 300
				})
				this.current = 1
			} else if (type === 'about') {
				uni.navigateTo({
					url: '/pages/product/index'
				})
			}
		},
		openCrushCheck() {
			if (typeof window !== 'undefined') {
				window.location.href = 'https://crashcheck.net/h5/'
			}
		},
		goBeian() {
			if (typeof window !== 'undefined') {
				window.open('https://beian.miit.gov.cn/', '_blank')
			}
		},
		showLanguagePicker() {
			const langKeys = ['zh', 'en', 'es', 'pt', 'ja', 'ko']
			const langNames = ['简体中文', 'English', 'Español', 'Português', '日本語', '한국어']
			uni.showActionSheet({
				itemList: langNames,
				success: (res) => {
					const lang = langKeys[res.tapIndex]
					setLocale(lang)
					this.currentLang = lang
				},
				fail: () => { }
			})
		}
	}
}
</script>
<style>
::v-deep .swiper .uni-swiper-wrapper .uni-swiper-dot-active {
	background: #666566 !important;
	width: 80rpx !important;
	height: 15rpx !important;
	border-radius: 10rpx !important;
}
</style>
<style>
.page {
	background-color: #f7f7f7;
	height: 100%;
	font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, "PingFang SC",
		"Hiragino Sans GB", "Microsoft YaHei", sans-serif;

}

.wuhu {
	display: flex;
	width: 100%;
}

.send {
	border: 1rpx solid #FF6333;
	color: #FF6333;
	height: 70rpx;
	width: 180rpx;
	border-radius: 70rpx;
	display: flex;
	align-items: center;
	justify-content: center;

}

.send text {
	margin-left: 30rpx;
}

.send image {
	width: 30rpx;
	height: 30rpx;
	margin-left: 10rpx;
	vertical-align: middle;
}

.connect-form {
	margin-top: 80rpx;
}

.connect-form image {
	width: 40rpx;
	height: 40rpx;
	margin-right: 20rpx;
}

.form-item {
	display: flex;
	margin-bottom: 40rpx;
	width: 42%;
}

.form-item input {
	width: 78%;
	border-bottom: 1rpx solid #fff;
	padding-bottom: 5rpx;
	text-indent: 10rpx;
}

.hero {
	width: 100%;
	color: #fff;
	height: 1000rpx;
	margin-top: 150rpx;
	font-weight: 100;
	font-size: 55rpx;
	box-sizing: border-box;
}

.hero .swiper {
	width: 100%;
	height: 100%;
}

.xi {
	margin-top: 250rpx;
	margin-left: 400rpx;
}

.hero .swiper-item {
	line-height: 80rpx;
}

.bottom-footer {
	padding: 100rpx 400rpx;
	background: #000;
	color: #fff;
}

.bottom-footer-top {
	display: flex;
	align-items: center;
}

.bottom-footer-top .logo image {
	width: 140rpx;
	height: 60rpx;
	margin-right: 20rpx;
}

.bottom-desc {
	font-size: 24rpx;
	color: rgb(255, 255, 255, 0.4);
	line-height: 40rpx;
}

.nav-bar {
	padding: 40rpx 260rpx;
	display: flex;
	flex-direction: row;
	align-items: center;
	justify-content: space-between;
	color: #fff;

}

.nav-logo {
	font-size: 32rpx;
	font-weight: 600;
	display: flex;
	align-items: center;

	image {
		width: 140rpx;
		height: 60rpx;
		margin-right: 15rpx;
	}
}

.nav-menu {
	flex-direction: row;
	display: flex;
	align-items: center;
}

.nav-item {
	font-size: 26rpx;
	margin-left: 40rpx;
	color: #fff;
	font-weight: 100;
}

.nav-item.active {
	color: #fff;
	font-weight: 500;
}

.lang-item {
	font-size: 28rpx;
	cursor: pointer;
}

.header {
	width: 100%;
	height: 1370rpx;
	background-image: url('/static/banner.png');
	background-size: 100% 100%;

}



.btn {
	min-width: 220rpx;
	height: 72rpx;
	border-radius: 36rpx;
	border-width: 2rpx;
	border-style: solid;
	display: flex;
	align-items: center;
	justify-content: center;
	margin: 0 18rpx;
}

.btn-outline {
	border-color: #111;
	background-color: #ffffff;
}

.btn-primary {
	border-color: #111;
	background-color: #111;
}

.btn-primary .btn-text {
	color: #ffffff;
}

.btn-text {
	font-size: 26rpx;
	color: #111;
}

.section {
	padding: 150rpx 400rpx 150rpx;
	display: flex;
	justify-content: space-between;
	background: #1A191A;
	color: #fff;
	font-weight: 100;
}

.section-produce {
	font-size: 55rpx;
	font-weight: 400;
}

.section-left {
	margin-top: 40rpx;
}

.section-products {
	margin-left: 150rpx;
	margin-top: 60rpx;
	font-size: 24rpx;
	font-weight: 100 !important;
	line-height: 55rpx;
}

.section-right {
	display: flex;
	flex-direction: column;
	align-items: center;
	margin-right: 200rpx;
}

.section-right .CrushCheck {
	width: 260rpx;
	height: 260rpx;
	margin-bottom: 30rpx;
	border-radius: 50rpx;
}

.seletion-right-title {
	font-size: 44rpx;
	font-weight: 400;
	display: flex;
	align-items: center;
	overflow: hidden;
}

.seletion-right-title image {
	width: 50rpx;
	height: 50rpx;
	vertical-align: middle;
	margin-top: 5rpx;
}

.section-right-desc {
	display: flex;
	flex-direction: column;
	align-items: center;
	font-weight: 100;
	font-size: 22rpx;
	margin-top: 40rpx;
}

.card-list {
	display: flex;
	flex-direction: row;
	justify-content: center;
	flex-wrap: wrap;
}

.card {
	width: 60%;
	max-width: 640rpx;
	background-color: #ffffff;
	border-width: 2rpx;
	border-style: solid;
	border-color: #e0e0e0;
	padding: 40rpx 30rpx;
	box-sizing: border-box;
	margin-bottom: 30rpx;
}

.card-title {
	font-size: 30rpx;
	font-weight: 600;
	margin-bottom: 18rpx;
}

.card-desc {
	font-size: 24rpx;
	color: #555;
	line-height: 1.6;
	margin-bottom: 26rpx;
}

.card-subtitle {
	font-size: 24rpx;
	font-weight: 500;
	margin-bottom: 14rpx;
}

.card-bullets {
	margin-bottom: 26rpx;
}

.bullet {
	display: block;
	font-size: 24rpx;
	color: #555;
	line-height: 1.6;
}

.card-more {
	font-size: 24rpx;
	color: #111;
	margin-top: 10rpx;
}

.footer {
	padding: 0 400rpx 100rpx;
	background: #1A191A;
	color: #fff;
	font-weight: 100;
	font-size: 26rpx;
}

.footer-title {
	font-size: 55rpx;
	font-weight: 400;
	margin-bottom: 30rpx;
}

.footer .t1 {
	width: 68%;
	line-height: 45rpx;
}
</style>
