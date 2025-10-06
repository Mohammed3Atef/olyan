// export default defineNuxtPlugin(() => {
//   const localePath = useLocalePath();
//   const talent_website_user_token = useCookie('talent_website_user_token');
//   if(import.meta.browser) {
//     const userToken = talent_website_user_token.value;
//     if(!(!!userToken)) {
//       return navigateTo(localePath('/auth/login'))
//     };
//   }
// })