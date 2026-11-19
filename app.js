const $=id=>document.getElementById(id);
function delay(ms){return new Promise(resolve=>setTimeout(resolve,ms));}

// 01 — Optimistic UI: immediately reflect the like, then reconcile the simulated server response.
async function likeDemo(optimistic){
 const heart=$(optimistic?"instantHeart":"slowLike"); // slowLike is selected below by id fallback
}
$("slowLikeBtn").addEventListener("click",async()=>{
 const btn=$("slowLikeBtn"),status=$("slowStatus"),ms=$("slowMs"),likes=$("slowLikes");
 btn.disabled=true;status.textContent="Saving…";ms.textContent="600 ms";
 await delay(600);status.textContent="Saved";ms.textContent="600 ms";
 $("slowLikes").textContent="1,205 likes";$("slowLikeBtn").textContent="Liked after 600ms";btn.disabled=false;
});
$("fastLikeBtn").addEventListener("click",async()=>{
 const heart=$("instantHeart"),status=$("fastStatus"),ms=$("fastMs"),likes=$("fastLikes");
 heart.classList.add("liked");heart.textContent="♥";likes.textContent="1,205 likes";status.textContent="Saving…";ms.textContent="0 ms";
 $("fastLikeBtn").disabled=true;await delay(600);status.textContent="Saved";ms.textContent="0 ms";$("fastLikeBtn").textContent="Liked instantly";$("fastLikeBtn").disabled=false;
});

// 02 — Skeleton layout appears immediately while content is simulated.
$("plainFeedBtn").addEventListener("click",async()=>{
 const feed=document.querySelector(".plain-feed"),btn=$("plainFeedBtn");btn.disabled=true;feed.innerHTML='<div class="feed-title">Feed <small>loading…</small></div><div class="blank-card"></div><div class="blank-card"></div><div class="blank-card"></div>';
 await delay(700);feed.innerHTML='<div class="feed-title">Feed <small>loaded · 0.7s</small></div><div class="loaded-item"></div><div class="loaded-item"></div>';btn.textContent="Feed loaded";btn.disabled=false;
});
$("skeletonBtn").addEventListener("click",async()=>{
 const feed=document.querySelector(".skeleton-feed"),btn=$("skeletonBtn");btn.disabled=true;feed.classList.add("loading");
 await delay(1500);feed.classList.remove("loading");feed.classList.add("loaded-feed");feed.innerHTML='<div class="feed-title">Feed <small>loaded · 1.5s</small></div><div class="loaded-item"></div><div class="loaded-item"></div>';btn.textContent="Feed loaded";btn.disabled=false;
});

// 03 — Tiny low-res preview is visible before the full image resolves.
$("plainImageBtn").addEventListener("click",async()=>{
 const frame=document.querySelector(".empty-photo"),btn=$("plainImageBtn");btn.disabled=true;frame.querySelector("span").textContent="LOADING FULL IMAGE…";await delay(1400);frame.querySelector(".empty-sky").style.opacity="1";frame.querySelector("span").remove();btn.textContent="Image loaded";btn.disabled=false;
});
$("progressiveBtn").addEventListener("click",async()=>{
 const frame=$("previewPhoto"),btn=$("progressiveBtn");btn.disabled=true;frame.classList.remove("loaded");$("imageState").textContent="Preview visible · loading full image";$("imageBytes").textContent="1 KB / 240 KB";
 for(let kb=1;kb<=240;kb+=8){$("imageBytes").textContent=`${Math.min(kb,240)} KB / 240 KB`;await delay(35);}
 frame.classList.add("loaded");$("imageState").textContent="Full image loaded";$("imageBytes").textContent="240 KB / 240 KB";btn.textContent="Image loaded";btn.disabled=false;
});

// 04 — Two progress curves over the same four-second interval.
function runProgress(prefix,eased){
 const btn=$(prefix+"Btn"),bar=$(prefix+"Bar"),pct=$(prefix+"Percent");btn.disabled=true;let start=performance.now();
 function tick(now){let t=Math.min(1,(now-start)/4000),v=eased?(t<.65?.02+.58*Math.pow(t/.65,1.8):.60+.40*Math.pow((t-.65)/.35,.55)): .02+.98*t;
 v=Math.min(1,v);bar.style.width=(v*100)+"%";pct.textContent=Math.round(v*100)+"%";
 if(t<1)requestAnimationFrame(tick);else{pct.textContent="100%";btn.textContent="Complete";btn.disabled=false;}}
 requestAnimationFrame(tick);
}
$("linearBtn").addEventListener("click",()=>runProgress("linear",false));
$("easedBtn").addEventListener("click",()=>runProgress("eased",true));

// 05 — Early upload starts in the background as soon as composition begins.
let earlyTimer=null;
$("earlyUploadBtn").addEventListener("click",()=>{
 const state=$("earlyUploadState"),btn=$("earlyUploadBtn");clearInterval(earlyTimer);let n=0;state.textContent="Uploading while you type · 0%";state.className="upload-state";
 earlyTimer=setInterval(()=>{n=Math.min(100,n+20);state.textContent=`Uploading while you type · ${n}%`;if(n===100){clearInterval(earlyTimer);state.textContent="✓ Ready before Share";state.className="upload-state done";}},180);
 btn.textContent="Background upload started";
});
$("lateUploadBtn").addEventListener("click",async()=>{
 const state=$("lateUploadState"),btn=$("lateUploadBtn");btn.disabled=true;state.textContent="Uploading now…";
 await delay(1100);state.textContent="✓ Posted";state.className="upload-state done";btn.textContent="Posted";btn.disabled=false;
});

// 06 — Search progress exposes useful work and a partial result rather than an empty spinner.
$("spinnerSearchBtn").addEventListener("click",async()=>{
 const btn=$("spinnerSearchBtn"),wait=document.querySelector(".search-wait");btn.disabled=true;wait.textContent="Searching 412 sites…";await delay(1500);wait.textContent="Search complete";btn.textContent="Search complete";btn.disabled=false;
});
$("busySearchBtn").addEventListener("click",async()=>{
 const btn=$("busySearchBtn"),count=$("siteCount");btn.disabled=true;count.textContent="0";
 for(let i=0;i<=412;i+=41){count.textContent=String(i);await delay(70);}
 btn.textContent="412 sites searched";btn.disabled=false;
});
