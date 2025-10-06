<template>
    <section class="survey-section py-10 px-6 md:px-12 lg:px-20">
      <div class="bg-[#f5f8fc] rounded-lg p-6 md:p-10">
        <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6">
          <!-- Button -->
    
  
          <!-- Text -->
          <div class="text-start">
            <h2 class="text-4xl md:text-5xl font-bold text-[#2D4F97] mb-4">
                الإستبيانات
            </h2>
            <p class="text-gray-600 text-sm max-w-lg">
              إنها أفضل طريقة للحصول على المعلومات و الحقائق إلى لا تود معرفتها و مصادر
              أخرى إنها تتميز بالسهولة و السرعة لتوفير الوقت و التكاليف
            </p>
          </div>
          <Button
            label="طلب عمل إستبيان لشركتك"
            class="custom-outline-button mb-4 lg:mb-0"
            outlined
          />
        </div>
  
        <!-- Form -->
        <div class="max-w-2xl">
          <form @submit.prevent="handleSubmit" class="space-y-6">
            <div>
              <input
                v-model="form.q1"
                type="text"
                placeholder="كيف تعرفت على خدمتنا"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-start bg-white"
                required
              />
            </div>
            <div>
              <input
                v-model="form.q2"
                type="text"
                placeholder="ما هي أفضل المشاريع اليوم في السوق السعودي"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-start bg-white"
                required
              />
            </div>
            <div>
              <input
                v-model="form.q3"
                type="text"
                placeholder="أفضل مطاعم الرياض"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-start bg-white"
                required
              />
            </div>

            <div>
              <button
                type="submit"
                :disabled="isSubmitting"
                class="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-orange-400 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200"
              >
                {{ isSubmitting ? 'جاري الإرسال...' : 'إرسال الإستبيان' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  </template>
  
  <script setup lang="ts">
  import { ref } from "vue";
  
  const form = ref({
    q1: "",
    q2: "",
    q3: "",
  });
  
  const isSubmitting = ref(false);
  
  const handleSubmit = async () => {
    try {
      isSubmitting.value = true;
      
      // Validate form
      if (!form.value.q1 || !form.value.q2 || !form.value.q3) {
        alert("يرجى ملء جميع الحقول المطلوبة");
        return;
      }
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log("Form submitted:", form.value);
      alert("تم إرسال الإستبيان بنجاح ✅");
      
      // Reset form
      form.value = {
        q1: "",
        q2: "",
        q3: "",
      };
    } catch (error) {
      console.error("Form submission error:", error);
      alert("حدث خطأ أثناء إرسال الإستبيان، يرجى المحاولة مرة أخرى");
    } finally {
      isSubmitting.value = false;
    }
  };
  </script>
  
  <style scoped>
  .survey-section {
    background-color: #f5f8fc;
  }

  /* Custom Outline Button */
  :deep(.custom-outline-button) {
    background: transparent;
    border: 2px solid var(--theme-primary);
    color: var(--theme-primary);
    padding: 0.5rem 1.5rem;
    border-radius: 0.5rem;
    font-weight: 600;
    font-size: 0.875rem;
    transition: all 0.3s ease;
    font-family: 'AbdElRadyPro', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  }

  :deep(.custom-outline-button:hover) {
    background: var(--theme-primary);
    color: white;
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(241, 146, 47, 0.3);
  }

  :deep(.custom-outline-button:active) {
    transform: translateY(0);
  }

  /* Form styling - matching contact us page */
  input {
    transition: all 0.3s ease;
  }

  input:focus {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(251, 146, 60, 0.15);
  }

  /* Form validation styling */
  input:invalid {
    border-color: #ef4444;
  }

  input:valid {
    border-color: #10b981;
  }

  /* Button loading state */
  button:disabled {
    cursor: not-allowed;
    opacity: 0.7;
  }

  /* Animation for form elements */
  .form-element {
    animation: fadeInUp 0.6s ease-out;
  }

  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* Responsive Design */
  @media (max-width: 768px) {
    .max-w-2xl {
      max-width: 100%;
    }
    
    :deep(.custom-outline-button) {
      font-size: 0.75rem;
      padding: 0.375rem 1rem;
    }
  }
  </style>
  