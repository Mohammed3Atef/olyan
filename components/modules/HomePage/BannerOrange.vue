<template>
  <section class="container mx-auto my-16">
    <div 
    class="banner-ad-section px-8 pt-8 rounded-xl" style="background-image: url('/imgs/banner-orange.jpg'); background-size: cover; background-position: center; background-repeat: no-repeat;"
    >
      <!-- Content -->
      <div class="lg:flex justify-between items-center">
        <!-- Right Side: Orange Shape -->
        <NuxtImg src="/imgs/blue.png" alt="Orange" />

        <div class="mb-6">
          <h2
            class="text-white text-2xl md:text-3xl lg:text-4xl font-bold mb-3"
          >
            إعلن معنا الآن
          </h2>
          <h3
            class="text-[#2D4F97] text-lg md:text-xl lg:text-2xl font-semibold mb-4"
          >
            Advertise now
          </h3>
          <p
            class="text-white/90 text-sm md:text-base leading-relaxed max-w-2xl"
          >
            نعرف مشكلة الرسم والطباعة هنا جداً، في الواقع، جميع المهن التي
            تتعامل مع عالم الاتصالات أهنا علامة مستقرة بشدة الكلمات
          </p>
        </div>

        <!-- CTA Button -->
        <!-- <div>
          <Button
            label="إعلن من هنا"
            class="custom-banner-button"
          >
          </Button>
        </div> -->
      </div>
    </div>
  </section>
</template>

<script setup>

</script>

<style scoped>
/* Custom Banner Button */
:deep(.custom-banner-button) {
  background: #2D4F97;
  border: 2px solid #2D4F97;
  color: white;
  padding: 0.875rem 2rem;
  border-radius: 0.75rem;
  font-weight: 700;
  font-size: 1rem;
  transition: all 0.3s ease;
  /* box-shadow: 0 4px 15px rgba(241, 146, 47, 0.3); */
}

:deep(.custom-banner-button:hover) {
  background: #2D4F97;
  border-color: #2D4F97;
  transform: translateY(-2px);
  /* box-shadow: 0 8px 25px rgba(241, 146, 47, 0.4); */
}

:deep(.custom-banner-button:active) {
  transform: translateY(0);
}

:deep(.custom-banner-button:focus) {
  outline: none;
  /* box-shadow: 0 0 0 3px rgba(241, 146, 47, 0.3); */
}

/* Responsive Design */
@media (max-width: 768px) {
  .banner-ad-section {
    padding: 1rem;
  }

  .relative.overflow-hidden {
    min-height: 180px;
  }

  .text-2xl {
    font-size: 1.5rem;
  }

  .text-lg {
    font-size: 1rem;
  }

  .text-sm {
    font-size: 0.875rem;
  }

  :deep(.custom-banner-button) {
    font-size: 0.875rem;
    padding: 0.75rem 1.5rem;
  }
}

/* RTL Support */
[dir="rtl"] {
  direction: rtl;
  text-align: right;
}

/* Animation for decorative elements */
@keyframes float {
  0%,
  100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
}

.absolute.w-16 {
  animation: float 6s ease-in-out infinite;
}

.absolute.w-8 {
  animation: float 4s ease-in-out infinite reverse;
}
</style>
