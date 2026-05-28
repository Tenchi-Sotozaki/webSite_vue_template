// defineNuxtConfig が見つからないエラーは型の問題なので一旦無視して構いません
export default defineNuxtConfig({
  compatibilityDate: '2026-05-28', // この行を追加
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/supabase'
  ],

    // 以下のブロックをごっそり追加します
  supabase: {
    redirectOptions: {
      login: '/admin/login',
      callback: '/confirm',
      exclude: ['/*'], // 全てのページを一旦ロック解除（/admin以下は自作ミドルウェアで守ります）
    }
  },

  // 【重要】runtimeConfig はファイル内に1つだけ記述する
  runtimeConfig: {
    // サーバーサイドのみで参照可能な環境変数
    openaiApiKey: process.env.NUXT_OPENAI_API_KEY,
    
    // クライアント側（ブラウザ）にも公開して良い環境変数は public の中に入れる
    public: {
      // 例: supabaseUrl: process.env.SUPABASE_URL,
    }
  },

  // その他の設定（devtoolsなど）も必要であればここに続ける
  devtools: { enabled: true }


})