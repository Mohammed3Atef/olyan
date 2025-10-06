<script setup>
</script>

<template>
  <div>
    <SubNav />
    <Navbar />
   
    <div class="main_content" :key="$route.fullPath">
      <slot />
    </div>
    <Footer />
  </div>
</template>
<style>
.main_content{
  min-height:50vh;
}
</style>