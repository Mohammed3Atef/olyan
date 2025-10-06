<script setup>
import { useLocalePath } from "#i18n";
import { ref, onMounted } from "vue";
import { useI18n } from "vue-i18n";
import { useToast } from "primevue/usetoast"; // Uncomment to use toast
import { email } from "@vee-validate/rules";

const localePath = useLocalePath();
const { t, locale } = useI18n();
const toast = useToast(); // Initialize toast notifications

const footerData = ref({
  contactRes: {
    phone: "+966 5894 293 854",
    email: "info@olyan.com",
  },
  socialLinks: {
    facebook: "https://facebook.com",
    twitter: "https://twitter.com",
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
  },
  description: "",
  copyright: "",
});
const subscribeForm = ref({ name: "", email: "" });

const fetchData = async () => {
  try {
    const useApiHandler = (await import("~/composables/baseUseFetch.js")).default;
    const response = await useApiHandler("settings", "GET");

    if (!response.success || !response.data?.data) {
      throw new Error(response.message || "Failed to load settings");
    }

    // Map settings array [{key, value}] -> object { key: value }
    const settingsMap = (response.data.data || []).reduce((acc, item) => {
      if (item && item.key) acc[item.key] = item.value ?? "";
      return acc;
    }, {});

    const currentLocale = locale?.value || "ar";
    const description =
      currentLocale === "ar"
        ? settingsMap.footer_txt_ar || ""
        : settingsMap.footer_txt_en || settingsMap.footer_txt_ar || "";

    footerData.value = {
      contactRes: {
        phone: settingsMap.mobile || "",
        email: settingsMap.email || "",
      },
      socialLinks: {
        whatsapp: settingsMap.whatsapp || "",
        youtube: settingsMap.youtube || "",
        facebook: settingsMap.facebook || "",
        snapchat: settingsMap.snapchat || "",
      },
      description: description || t("footer.companyDescription"),
      copyright: `© ${new Date().getFullYear()} ${t("APP_NAME")} - ${t(
        "footer.allRightsReserved"
      )}`,
    };
  } catch (error) {
    console.error("Error setting footer data:", error);
    // Fallback data in case of any issues
    footerData.value = {
      contactRes: {
        phone: "+966 123 456 789",
        email: "info@olyan.com",
      },
      socialLinks: {
        whatsapp: "",
        youtube: "",
        facebook: "",
        snapchat: "",
      },
      description: t("footer.companyDescription"),
      copyright: t("footer.copyright", { year: new Date().getFullYear() }),
    };
  }
};

const subscribe = async () => {
  if (!subscribeForm.value.name || !subscribeForm.value.email) {
    toast.add({
      severity: "warn",
      summary: t("common.warning"),
      detail: t("footer.newsletter.fillFields"),
      life: 3000,
    });
    return;
  }

  // Simulate subscription success for now
  try {
    console.log("Newsletter subscription:", subscribeForm.value);
    
    toast.add({
      severity: "success",
      summary: t("common.success"),
      detail: t("footer.newsletter.subscribeSuccess"),
      life: 3000,
    });
    
    // Clear form
    subscribeForm.value.name = "";
    subscribeForm.value.email = "";
  } catch (error) {
    toast.add({
      severity: "error",
      summary: t("common.error"),
      detail: t("footer.newsletter.subscribeError"),
      life: 3000,
    });
  }
};

const getSocialIcon = (key) => {
  const icons = {
    facebook: "/media/imgs/f1.svg",
    linkedIn: "/media/imgs/f5.svg",
    instagram: "/media/imgs/f2.svg",
    youtube: "/media/imgs/f4.svg",
    x: "/media/imgs/f3.svg",
  };
  return icons[key] || "";
};

const getSocialIconName = (key) => {
  const icons = {
    facebook: "mdi:facebook",
    linkedIn: "mdi:linkedin",
    instagram: "mdi:instagram",
    youtube: "mdi:youtube",
    x: "mdi:twitter",
    twitter: "mdi:twitter",
  };
  return icons[key] || "mdi:link";
};

const getContactIcon = (key) => {
  const icons = {
    phone: "/media/imgs/f6.svg", 
    email: "/media/imgs/f7.svg",
    // address: "/media/imgs/f8.svg"
  };
  return icons[key] || "";
};

onMounted(fetchData);

// Build proper WhatsApp link from settings value (phone or URL)
const buildWhatsappLink = (value) => {
  if (!value) return "";
  const trimmed = String(value).trim();
  // If already a URL, return as is
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  // Remove non-digits, keep leading + for intl, then strip + for wa.me
  const digits = trimmed.replace(/[^0-9]/g, "");
  if (!digits) return "";
  return `https://wa.me/${digits}`;
};
</script>
<template>
  <Toast />
  
  <footer class="bg-theme-secondary text-theme-white">
    <div class="container mx-auto px-4 py-12">
      <div class="grid lg:grid-cols-4 md:grid-cols-2  grid-cols-1 gap-4">
        <!-- Logo and Newsletter Section -->
        <div class="lg:col-span-2">
          <!-- Logo -->
          <div class="mb-3">
            <img
              src="/imgs/footer-logo.svg"
              alt="Olyan Logo"
              class="h-16 w-auto me-auto"
            />
          </div>

 
          <p class="text-white text-[14px] leading-relaxed w-[85%]">
            {{ footerData.description }}
          </p>

 
        </div>

        <!-- Important Links -->
        <div class="lg:col-span-1">
          <h3 class="text-lg font-bold mb-6 text-theme-white">
            {{ t("footer.importantLinks") }}
          </h3>
          <ul class="space-y-3">
            <li>
              <NuxtLink
                :to="localePath('/')"
                class="text-blue-200 hover:text-theme-white transition-colors duration-200 text-sm"
              >
                {{ t("home") }}
              </NuxtLink>
            </li>
            <li>
              <span class="text-blue-200 text-sm cursor-default">
                {{ t("investment_opportunities") }}
              </span>
            </li>
            <li>
              <NuxtLink
                :to="localePath('/contact-us')"
                class="text-blue-200 hover:text-theme-white transition-colors duration-200 text-sm"
              >
                {{ t("contact_us") }}
              </NuxtLink>
            </li>
         
 
            <li>
              <NuxtLink
                :to="localePath('/about-us')"
                class="text-blue-200 hover:text-theme-white transition-colors duration-200 text-sm"
              >
                {{ t("about") }}
              </NuxtLink>
            </li>
    
            <li>
              <NuxtLink
                :to="localePath('/terms')"
                class="text-blue-200 hover:text-theme-white transition-colors duration-200 text-sm"
              >
                {{ t("footer.termsConditions") }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                :to="localePath('/policy')"
                class="text-blue-200 hover:text-theme-white transition-colors duration-200 text-sm"
              >
                {{ t("footer.policies") }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- About Section -->
        <!-- <div class="">
          <h3 class="text-lg font-bold mb-6 text-theme-white opacity-0">
            .
          </h3>
          <ul class="space-y-3">
            <li>
              <NuxtLink
                :to="localePath('/about-us')"
                class="text-blue-200 hover:text-theme-white transition-colors duration-200 text-sm"
              >
                {{ t("about") }}
              </NuxtLink>
            </li>
    
            <li>
              <NuxtLink
                :to="localePath('/terms')"
                class="text-blue-200 hover:text-theme-white transition-colors duration-200 text-sm"
              >
                {{ t("footer.termsConditions") }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                :to="localePath('/policy')"
                class="text-blue-200 hover:text-theme-white transition-colors duration-200 text-sm"
              >
                {{ t("footer.policies") }}
              </NuxtLink>
            </li>
          </ul>
        </div> -->
        <!-- App Downloads & Social Media Section -->
        <div class="lg:col-span-1">
          <!-- App Download Title -->
          <h3 class="text-lg font-bold mb-6 text-theme-white">
            {{ t("footer.downloadApp") }}
          </h3>

          <!-- App Store Buttons -->
          <div class="mb-8 flex items-center gap-4">
            <img src="/imgs/play.png" alt="Google Play" />
            <img src="/imgs/apple.png" alt="App Store" />
          </div>

          <!-- Social Media -->
          <div class="w-full">
            <h3 class="text-lg font-bold mb-6 text-theme-white">
              {{ t("footer.socialMedia") }}
            </h3>
            <div class="flex items-center gap-4">
              <a
                v-if="footerData.socialLinks.whatsapp"
                :href="buildWhatsappLink(footerData.socialLinks.whatsapp)"
                target="_blank"
                rel="noopener"
                aria-label="WhatsApp"
              >
                <img src="/imgs/whatsapp.png" alt="WhatsApp" />
              </a>
              <a v-if="footerData.socialLinks.youtube" :href="footerData.socialLinks.youtube" target="_blank" rel="noopener">
                <img src="/imgs/youtube.png" alt="YouTube" />
              </a>
              <a v-if="footerData.socialLinks.facebook" :href="footerData.socialLinks.facebook" target="_blank" rel="noopener">
                <img src="/imgs/facebook.png" alt="Facebook" />
              </a>
              <a v-if="footerData.socialLinks.snapchat" :href="footerData.socialLinks.snapchat" target="_blank" rel="noopener">
                <img src="/imgs/snapchat.png" alt="Snapchat" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Copyright Bar -->
      <div class="mt-12 pt-8 border-t border-blue-600/20">
        <div class="text-center">
          <p class="text-blue-200 text-sm">
            {{
              footerData?.copyright ||
              t("footer.allRightsReserved", { year: new Date().getFullYear() })
            }}
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
/* Custom animations and transitions */
.group:hover .group-hover\:translate-x-1 {
  transform: translateX(0.25rem);
}

/* Smooth hover effects for social links */
.hover\:scale-110:hover {
  transform: scale(1.1);
}

/* Focus states for inputs */
input:focus {
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

/* Gradient text effect */
.gradient-text {
  background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Animation for floating elements */
@keyframes float {
  0%,
  100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
}

.animate-float {
  animation: float 6s ease-in-out infinite;
}

/* Responsive improvements */
@media (max-width: 768px) {
  .container {
    padding-left: 1rem;
    padding-right: 1rem;
  }
}

/* Loading spinner improvements */
.loading-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 200px;
}
</style>
