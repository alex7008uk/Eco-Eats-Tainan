<scrtip setup lang="ts"></scrtip>

<template>
  <div class="container">
    <div class="content">
      <div class="title">
        <span class="title__main">ECO EATS</span>
        <br />
        <span class="title__sub">Tainan</span>
      </div>
      <div class="related"></div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.container {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: fixed radial-gradient(circle 65vw at center, transparent, #ffffff),
    url("@/assets/home.jpg") center/cover;
}

.content {
  width: 65vw;
}

.title {
  color: transparent; /* 文字顏色設定透明 */
  background-image: linear-gradient(
    45deg,
    #080808,
    #616161
  ); /* 設定漸層角度及顏色 */
  background-clip: text;

  &__main {
    font-size: 6.5rem;
    font-weight: bold;
  }
  &__sub {
    font-size: 5rem;
  }
}
</style>
