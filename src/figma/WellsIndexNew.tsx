import React, {useState} from "react";
import { Bell } from "lucide-react";
const assetPathPrefix = import.meta.env.BASE_URL + "wells-figma";
const imgChatGptImage20269221148362 = `${assetPathPrefix}/36c565f6825c8457.png`;
const img78F53Bbf7F230F49D2Ae84A0Fbb887852 = `${assetPathPrefix}/509a4b9c1e71aea9.png`;
const img55893A4Dc8D1431C0152514F252Be70E1 = `${assetPathPrefix}/b7430adf321ab560.png`;
const img20261010417231 = `${assetPathPrefix}/30a4f8249b271842.png`;
const img20261010417331 = `${assetPathPrefix}/ff25efa05cd4b1b3.png`;
const img20261010417401 = `${assetPathPrefix}/8616ca258f291dd8.png`;
const img001883410701 = `${assetPathPrefix}/80eb661e00571f46.png`;
const imgWellsFarmBlender = `${assetPathPrefix}/3e2c3eae431cdc74.png`;
const img1 = `${assetPathPrefix}/30815e477a9e1247.png`;
const img3 = `${assetPathPrefix}/ed405a7e591487e9.png`;
const img5 = `${assetPathPrefix}/94d6e181bd775020.png`;
const imgSorrelRedVeinedRemovebg1 = `${assetPathPrefix}/f5a66ebd59016dd1.png`;
const img7 = `${assetPathPrefix}/6fffe8b5d8b1ccc5.png`;
const img675De64DE5064298A98C8B292Dde51C51 = `${assetPathPrefix}/18c8b04762fa774c.png`;
const imgB3B7319F2C9C414B904BAc8E1C6Adb841 = `${assetPathPrefix}/34496cc633e56cec.png`;
const imgImage1 = `${assetPathPrefix}/2597cbbe05905b50.png`;
const imgEllipse = `${assetPathPrefix}/003e9983d71357c9.svg`;
const imgEllipse1 = `${assetPathPrefix}/32cee8fd2504a64f.svg`;
const imgEllipse2 = `${assetPathPrefix}/dd613abf451eb631.svg`;
const imgEllipse3 = `${assetPathPrefix}/3628cd371764fef9.svg`;
const imgYourSpaceYourPlanet = `${assetPathPrefix}/c5eeb5063cdaa3cc.svg`;
const img78F53Bbf7F230F49D2Ae84A0Fbb887851 = `${assetPathPrefix}/ac9427dcf8059e11.svg`;
const imgGroup = `${assetPathPrefix}/a9c454fa2d72ffd0.svg`;
const imgGroup1 = `${assetPathPrefix}/4b23aebd57f387c7.svg`;
const imgGroup2 = `${assetPathPrefix}/c675d89668b43daa.svg`;
const imgGroup3 = `${assetPathPrefix}/286762b41988a0c8.svg`;
const imgGroup4 = `${assetPathPrefix}/5098b82a4cbfd7be.svg`;
const imgGroup5 = `${assetPathPrefix}/cc928067448fcfed.svg`;
const imgEllipse4 = `${assetPathPrefix}/0c43c3cb96915509.svg`;
const imgIconPower = `${assetPathPrefix}/13caf4098eac4bf1.svg`;
const imgIconMode = `${assetPathPrefix}/3e5230482b160517.svg`;
const imgIconLight = `${assetPathPrefix}/026daef1ce24659d.svg`;
const imgIconLock = `${assetPathPrefix}/e9cde3bc4533c76a.svg`;
const imgIconTimer = `${assetPathPrefix}/7fb665667a2c7988.svg`;
const imgVector7 = `${assetPathPrefix}/c2f7b5f15e5720f2.svg`;
const imgEllipse5 = `${assetPathPrefix}/6b75f6dd9199028a.svg`;
const imgGroup6 = `${assetPathPrefix}/66d2ee8da8ce6eb7.svg`;
const imgGroup7 = `${assetPathPrefix}/6fc94d5d5a1e0023.svg`;
const imgMaskGroup = `${assetPathPrefix}/9fc235fc13fe89f3.svg`;
const imgVector = `${assetPathPrefix}/8195d6294a029c9a.svg`;
const imgGroup18 = `${assetPathPrefix}/c3137df359ae59a8.svg`;
const img = `${assetPathPrefix}/c22794ed3a9ec079.svg`;
const img2 = `${assetPathPrefix}/486bdc296c97d172.svg`;
const img4 = `${assetPathPrefix}/699acee581edda59.svg`;
const img6 = `${assetPathPrefix}/2a48cf82623fd09d.svg`;
const imgVector18 = `${assetPathPrefix}/6ac1b3f29ee354cd.svg`;
const imgEllipse6 = `${assetPathPrefix}/16cca17a3fa7172a.svg`;
const imgEllipse7 = `${assetPathPrefix}/8dcea80a125029e6.svg`;
const imgUnion = `${assetPathPrefix}/4ee5a4a2265ae82b.svg`;
const imgIconPower1 = `${assetPathPrefix}/f81b0b1decbdc807.svg`;
const imgIcon = `${assetPathPrefix}/d4d44adbba941d32.svg`;
const imgIcon1 = `${assetPathPrefix}/600550a9b7fca53a.svg`;
const imgIcon2 = `${assetPathPrefix}/0000c676ed5a75f0.svg`;
const img8 = `${assetPathPrefix}/31c8c89b53be0f3c.svg`;

export default function WellsIndexNew() {
  const [selectedProduct,setSelectedProduct]=useState(() => {try{return JSON.parse(localStorage.getItem("wells-demo-v2")||"{}").model==="Slim"?"Slim":"Wide"}catch{return "Wide"}});
  const isSlim=selectedProduct==="Slim";
  const select=(v:"Wide"|"Slim")=>{setSelectedProduct(v);window.dispatchEvent(new CustomEvent("wf-product",{detail:v}));};
  return (
    <div className="bg-white relative size-full" data-node-id="691:3518" data-name="메인페이지">
      <div className="absolute h-[1017px] left-0 top-[3383px] w-[390px]" data-node-id="691:3519" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 390 1017' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(31.2 0 0 17.289 136.5 844.11)'><stop stop-color='rgba(203,246,228,0.85)' offset='0'/><stop stop-color='rgba(203,246,228,0)' offset='1'/></radialGradient></defs></svg>\"), url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 390 1017' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(30.81 0 0 25.425 374.4 640.71)'><stop stop-color='rgba(203,242,255,0.54)' offset='0'/><stop stop-color='rgba(203,242,255,0)' offset='1'/></radialGradient></defs></svg>\"), url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 390 1017' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(31.2 0 0 26.442 39 457.65)'><stop stop-color='rgba(203,238,255,0.62)' offset='0'/><stop stop-color='rgba(203,238,255,0)' offset='1'/></radialGradient></defs></svg>\"), url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 390 1017' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(33.54 0 0 21.866 358.8 223.74)'><stop stop-color='rgba(212,246,233,0.85)' offset='0'/><stop stop-color='rgba(212,246,233,0)' offset='1'/></radialGradient></defs></svg>\")" }} data-name="빛 / 오팔 그라데이션" />
      <div className="absolute h-[1733px] left-0 top-[944px] w-[390px]" data-node-id="691:3520" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 390 1733' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(31.2 0 0 27.728 386.1 1455.7)'><stop stop-color='rgba(205,238,255,0.63)' offset='0'/><stop stop-color='rgba(205,238,255,0)' offset='1'/></radialGradient></defs></svg>\"), url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 390 1733' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(33.15 0 0 38.126 54.6 1109.1)'><stop stop-color='rgba(212,247,237,0.84)' offset='0'/><stop stop-color='rgba(212,247,237,0)' offset='1'/></radialGradient></defs></svg>\"), url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 390 1733' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(29.25 0 0 27.728 331.5 727.86)'><stop stop-color='rgba(213,244,255,0.64)' offset='0'/><stop stop-color='rgba(213,244,255,0)' offset='1'/></radialGradient></defs></svg>\"), url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 390 1733' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(29.055 0 0 33.793 390 450.58)'><stop stop-color='rgba(197,235,255,0.55)' offset='0'/><stop stop-color='rgba(197,235,255,0)' offset='1'/></radialGradient></defs></svg>\"), url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 390 1733' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(31.59 0 0 31.194 46.8 329.27)'><stop stop-color='rgba(194,245,223,0.73)' offset='0'/><stop stop-color='rgba(194,245,223,0)' offset='1'/></radialGradient></defs></svg>\")" }} data-name="빛 / 오팔 그라데이션" />
      <div className="absolute left-[-90px] size-[315px] top-[-8px]" data-node-id="691:3521" data-name="Ellipse">
        <div className="absolute inset-[-28.57%]">
          <img alt="" className="block max-w-none size-full" src={imgEllipse} />
        </div>
      </div>
      <div className="absolute left-[calc(50%+35px)] size-[220px] top-[-20px]" data-node-id="691:3522" data-name="Ellipse">
        <div className="absolute inset-[-27.27%]">
          <img alt="" className="block max-w-none size-full" src={imgEllipse1} />
        </div>
      </div>
      <div className="absolute left-[76px] size-[240px] top-[388px]" data-node-id="691:3523" data-name="Ellipse">
        <div className="absolute inset-[-16.67%]">
          <img alt="" className="block max-w-none size-full" src={imgEllipse2} />
        </div>
      </div>
      <div className="absolute left-[calc(25%+18.5px)] size-[164px] top-[424px]" data-node-id="691:3524" data-name="Ellipse">
        <div className="absolute inset-[-30.49%]">
          <img alt="" className="block max-w-none size-full" src={imgEllipse3} />
        </div>
      </div>
      <div className="absolute blur-[2px] h-[622px] left-0 top-[208px] w-[390px]" data-node-id="691:3525" data-name="ChatGPT Image 2026년 9월 22일 오전 11_48_36 2">
        <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none size-full" src={imgChatGptImage20269221148362} />
      </div>
      <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[24px] overflow-clip top-[148px] w-[334px]" data-node-id="691:3526" data-name="Hero title">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[18px] relative shrink-0 text-[#117539] text-[12px] tracking-[-1%] w-[334px]" data-node-id="691:3527">
          NATURE, IN YOUR ORBIT.
        </p>
        <div
          className="h-[89.806px] relative shrink-0 w-[252px]"
          data-node-id="691:3528"
          data-name="Your space.
Your planet."
        >
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgYourSpaceYourPlanet} />
        </div>
      </div>
      <div className="absolute contents left-[-137px] top-[2574px]" data-node-id="691:3549">
        <div className="absolute contents left-0 top-[2574px]" data-node-id="691:3550" data-name="Mask group">
          <div className="absolute h-[811px] left-[-119px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[119px_5px] mask-size-[390px_783px] rounded-tl-[24px] rounded-tr-[24px] top-[2569px] w-[540px]" data-node-id="691:3552" style={{ maskImage: `url("${img78F53Bbf7F230F49D2Ae84A0Fbb887851}")` }} data-name="78f53bbf7f230f49d2ae84a0fbb88785 1">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-tl-[24px] rounded-tr-[24px] size-full" src={img78F53Bbf7F230F49D2Ae84A0Fbb887852} />
          </div>
        </div>
        <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[24px] overflow-clip top-[2730px] w-[342px]" data-node-id="691:3553" data-name="2열 × 3행 기능 카드">
          <div className="content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0 w-[342px]" data-node-id="691:3554" data-name="기능 1행">
            <div className="border border-[var(--color\/white,white)] border-solid content-stretch flex flex-col gap-[12px] h-[163px] items-start overflow-clip p-[16px] relative rounded-[20px] shrink-0 w-[165px]" data-node-id="691:3555" style={{ backgroundImage: "linear-gradient(154.33154035995338deg, rgba(255, 255, 255, 0.891) 4.5455%, rgba(239, 255, 247, 0.855) 95.455%)" }} data-name="Glass feature">
              <div className="overflow-clip relative shrink-0 size-[34px]" data-node-id="691:3556" data-name="Icon / 0">
                <div className="absolute inset-[2.94%_17.65%_11.76%_11.76%]" data-node-id="691:3557" data-name="Group">
                  <div className="absolute inset-[-2.93%_-3.54%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup} />
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[26px] relative shrink-0 text-[16px] text-[color:var(--color-ui-deep-forest,#14452b)] tracking-[-1%] w-[133px]" data-node-id="691:3559">
                식물 전용 햇살 LED
              </p>
              <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[16px] relative shrink-0 text-[#59665d] text-[12px] tracking-[-1%] w-[133px]" data-node-id="691:3560">
                식물 성장 LED로 최적의 환경을 조성해요.
              </p>
            </div>
            <div className="border border-[var(--color\/white,white)] border-solid content-stretch flex flex-col gap-[12px] h-[163px] items-start overflow-clip p-[16px] relative rounded-[20px] shrink-0 w-[165px]" data-node-id="691:3561" style={{ backgroundImage: "linear-gradient(154.33154035995338deg, rgba(255, 255, 255, 0.891) 4.5455%, rgba(239, 255, 247, 0.855) 95.455%)" }} data-name="Glass feature">
              <div className="overflow-clip relative shrink-0 size-[34px]" data-node-id="691:3562" data-name="Icon / 1">
                <div className="absolute inset-[5.88%_17.65%_8.82%_19.73%]" data-node-id="691:3563" data-name="Group">
                  <div className="absolute inset-[-2.93%_-3.99%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup1} />
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[26px] relative shrink-0 text-[16px] text-[color:var(--color-ui-deep-forest,#14452b)] tracking-[-1%] w-[133px]" data-node-id="691:3565">
                손쉬운 터치 버튼
              </p>
              <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[16px] relative shrink-0 text-[#59665d] text-[12px] tracking-[-1%] w-[133px]" data-node-id="691:3566">
                편리한 터치 버튼으로 손쉽게 조작하고 관리해요.
              </p>
            </div>
          </div>
          <div className="content-stretch flex h-[140px] items-start overflow-clip relative shrink-0 w-[342px]" data-node-id="691:3567" data-name="기능 2행">
            <div className="border border-[#ffffff33] border-solid content-stretch flex flex-col gap-[12px] h-[140px] items-start overflow-clip p-[16px] relative rounded-[20px] shrink-0 w-[342px]" data-node-id="691:3568" style={{ backgroundImage: "linear-gradient(168.73709522035224deg, rgba(32, 63, 37, 0.32) 4.5455%, rgba(13, 36, 27, 0.58) 95.455%)" }} data-name="Glass feature">
              <div className="overflow-clip relative shrink-0 size-[34px]" data-node-id="691:3569" data-name="Icon / 4">
                <div className="absolute inset-[8.82%_17.65%_3.69%_26.47%]" data-node-id="691:3570" data-name="Group">
                  <div className="absolute inset-[-2.86%_-4.47%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup2} />
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[26px] relative shrink-0 text-[16px] text-[color:var(--color-foundation-white,white)] tracking-[-1%] w-[309px]" data-node-id="691:3572">
                스마트 온도 조절
              </p>
              <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color-foundation-white,white)] tracking-[-1%] w-[309px]" data-node-id="691:3573">
                자동 쿨링 시스템으로 사계절 최적의 물온도를 조성해요.
              </p>
            </div>
          </div>
          <div className="content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0 w-[342px]" data-node-id="691:3574" data-name="기능 3행">
            <div className="border border-[#ffffff33] border-solid content-stretch flex flex-col gap-[12px] h-[241px] items-start overflow-clip p-[16px] relative rounded-[20px] shrink-0 w-[165px]" data-node-id="691:3575" style={{ backgroundImage: "linear-gradient(144.60372637801197deg, rgba(32, 63, 37, 0.32) 4.5455%, rgba(13, 36, 27, 0.58) 95.455%)" }} data-name="Glass feature">
              <div className="overflow-clip relative shrink-0 size-[34px]" data-node-id="691:3576" data-name="Icon / 3">
                <div className="absolute inset-[25.17%_14.71%_25.17%_8.82%]" data-node-id="691:3577" data-name="Group">
                  <div className="absolute inset-[-5.03%_-3.27%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup3} />
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[26px] relative shrink-0 text-[16px] text-[color:var(--color-foundation-white,white)] tracking-[-1%] w-[133px]" data-node-id="691:3579">
                신선한 공기 공급
              </p>
              <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[16px] relative shrink-0 text-[12px] text-[color:var(--color-foundation-white,white)] tracking-[-1%] w-[133px]" data-node-id="691:3580">
                에어필터를 통해 신선한 공기를 공급해요.
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[12px] h-[113px] items-start overflow-clip p-[16px] relative rounded-[20px] shrink-0 w-[165px]" data-node-id="691:3581" style={{ backgroundImage: "linear-gradient(161.57349768304573deg, rgba(255, 255, 255, 0.891) 4.5455%, rgba(239, 255, 247, 0.855) 95.455%)" }} data-name="Glass feature">
              <div className="overflow-clip relative shrink-0 size-[34px]" data-node-id="691:3582" data-name="Icon / 5">
                <div className="absolute inset-[8.82%_17.65%_8.82%_14.71%]" data-node-id="691:3583" data-name="Group">
                  <div className="absolute inset-[-3.04%_-3.7%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup4} />
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[26px] relative shrink-0 text-[16px] text-[color:var(--color-ui-deep-forest,#14452b)] tracking-[-1%] w-[133px]" data-node-id="691:3585">
                안심 무공해 배지
              </p>
            </div>
            <div className="absolute content-stretch flex flex-col gap-[12px] h-[113px] items-start left-[177px] overflow-clip p-[16px] rounded-[20px] top-[128px] w-[165px]" data-node-id="691:3586" style={{ backgroundImage: "linear-gradient(161.57349768304573deg, rgba(255, 255, 255, 0.891) 4.5455%, rgba(239, 255, 247, 0.855) 95.455%)" }} data-name="Glass feature">
              <div className="overflow-clip relative shrink-0 size-[34px]" data-node-id="691:3587" data-name="Icon / 2">
                <div className="absolute inset-[14.71%_17.65%_11.76%_11.76%]" data-node-id="691:3588" data-name="Group">
                  <div className="absolute inset-[-3.4%_-3.54%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup5} />
                  </div>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[24px] relative shrink-0 text-[16px] text-[color:var(--color\/leaf-900,#14452b)] tracking-[-1%] w-[133px]" data-node-id="691:3590">
                투명 전면 도어
              </p>
            </div>
          </div>
        </div>
        <div className="absolute h-[169px] left-[-137px] top-[3214px] w-[512px]" data-node-id="691:3591" data-name="55893a4dc8d1431c0152514f252be70e 1">
          <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none size-full" src={img55893A4Dc8D1431C0152514F252Be70E1} />
        </div>
      </div>
      <div className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[0] left-[195px] text-[32px] text-[color:var(--color-foundation-white,white)] text-center top-[2626px] tracking-[3%] w-[342px]" data-node-id="691:3592">
        <p className="leading-[38px] mb-0">MiniFam</p>
        <p className="leading-[38px]">Growing System</p>
      </div>
      <div className="absolute h-[49px] left-[29px] top-[2190px] w-[336px]" data-node-id="691:3593" data-name="Wells Farm Control Icons / SVG">
        <div className="absolute left-[-89px] size-[206px] top-[362px]" data-node-id="691:3594" data-name="Ellipse">
          <div className="absolute inset-[-38.83%]">
            <img alt="" className="block max-w-none size-full" src={imgEllipse4} />
          </div>
        </div>
        <div className="absolute contents left-[-6px] top-[-188px]" data-node-id="691:3595">
          <div className="absolute contents left-[-6px] top-[-188px]" data-node-id="691:3596">
            <div className="absolute contents left-[-6px] top-[-188px]" data-node-id="691:3597">
              <div className="absolute border border-[#ffffffe0] border-solid h-[82px] left-[-6px] rounded-[19px] shadow-[0px_5px_18px_0px_#214f460f] top-[-188px] w-[342px]" data-node-id="691:3598" style={{ backgroundImage: "linear-gradient(173.34691490372663deg, rgba(255, 255, 255, 0.94) 4.5455%, rgba(255, 255, 255, 0.59) 95.455%)" }} data-name="Rectangle" />
            </div>
            <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[28px] left-[14px] text-[#117539] text-[20px] top-[-163px] tracking-[-1%] w-[32px]" data-node-id="691:3599">
              01
            </p>
            <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[24px] left-[54px] text-[#202d25] text-[17px] top-[-170px] tracking-[-1%] w-[96px]" data-node-id="691:3600">
              LIGHT
            </p>
            <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[22px] left-[158px] text-[#202d25] text-[14px] top-[-168px] tracking-[-1%] w-[138px]" data-node-id="691:3601">
              빛 조정하기
            </p>
            <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[18px] left-[54px] text-[#59665d] text-[12px] top-[-140px] tracking-[-1%] w-[244px]" data-node-id="691:3602">
              LED 점등과 함께 간편하게 시작해요.
            </p>
          </div>
          <div className="absolute contents left-[-6px] top-[-90px]" data-node-id="691:3603">
            <div className="absolute border border-[#ffffffe0] border-solid h-[82px] left-[-6px] rounded-[19px] shadow-[0px_5px_18px_0px_#214f460f] top-[-90px] w-[342px]" data-node-id="691:3604" style={{ backgroundImage: "linear-gradient(173.34691490372663deg, rgba(255, 255, 255, 0.94) 4.5455%, rgba(255, 255, 255, 0.59) 95.455%)" }} data-name="Rectangle" />
            <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[28px] left-[14px] text-[#117539] text-[20px] top-[-65px] tracking-[-1%] w-[32px]" data-node-id="691:3605">
              02
            </p>
            <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[24px] left-[54px] text-[#202d25] text-[17px] top-[-72px] tracking-[-1%] w-[96px]" data-node-id="691:3606">
              MODE
            </p>
            <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[22px] left-[158px] text-[#202d25] text-[14px] top-[-70px] tracking-[-1%] w-[138px]" data-node-id="691:3607">
              모드 설정하기
            </p>
            <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[18px] left-[54px] text-[#59665d] text-[12px] top-[-42px] tracking-[-1%] w-[244px]" data-node-id="691:3608">
              원하는 재배 모드를 손쉽게 선택해요.
            </p>
          </div>
          <div className="absolute contents left-[-6px] top-[8px]" data-node-id="691:3609">
            <div className="absolute border border-[#ffffffe0] border-solid h-[82px] left-[-6px] rounded-[19px] shadow-[0px_5px_18px_0px_#214f460f] top-[8px] w-[342px]" data-node-id="691:3610" style={{ backgroundImage: "linear-gradient(173.34691490372663deg, rgba(255, 255, 255, 0.94) 4.5455%, rgba(255, 255, 255, 0.59) 95.455%)" }} data-name="Rectangle" />
            <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[28px] left-[14px] text-[#117539] text-[20px] top-[33px] tracking-[-1%] w-[32px]" data-node-id="691:3611">
              03
            </p>
            <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[24px] left-[54px] text-[#202d25] text-[17px] top-[26px] tracking-[-1%] w-[96px]" data-node-id="691:3612">
              TIMER
            </p>
            <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[22px] left-[158px] text-[#202d25] text-[14px] top-[28px] tracking-[-1%] w-[138px]" data-node-id="691:3613">
              시간 맞추기
            </p>
            <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[18px] left-[54px] text-[#59665d] text-[12px] top-[56px] tracking-[-1%] w-[244px]" data-node-id="691:3614">
              생활 리듬에 맞춰 시간을 설정해요.
            </p>
          </div>
          <div className="absolute contents left-[-6px] top-[106px]" data-node-id="691:3615">
            <div className="absolute border border-[#ffffffe0] border-solid h-[82px] left-[-6px] rounded-[19px] shadow-[0px_5px_18px_0px_#214f460f] top-[106px] w-[342px]" data-node-id="691:3616" style={{ backgroundImage: "linear-gradient(173.34691490372663deg, rgba(255, 255, 255, 0.94) 4.5455%, rgba(255, 255, 255, 0.59) 95.455%)" }} data-name="Rectangle" />
            <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[28px] left-[14px] text-[#117539] text-[20px] top-[131px] tracking-[-1%] w-[32px]" data-node-id="691:3617">
              04
            </p>
            <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[24px] left-[54px] text-[#202d25] text-[17px] top-[124px] tracking-[-1%] w-[96px]" data-node-id="691:3618">
              DRAIN
            </p>
            <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[22px] left-[158px] text-[#202d25] text-[14px] top-[126px] tracking-[-1%] w-[138px]" data-node-id="691:3619">
              물 빼기
            </p>
            <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[18px] left-[54px] text-[#59665d] text-[12px] top-[154px] tracking-[-1%] w-[244px]" data-node-id="691:3620">
              배수 기능으로 관리까지 간편하게.
            </p>
          </div>
          <div className="absolute contents left-[-6px] top-[204px]" data-node-id="691:3621">
            <div className="absolute border border-[#ffffffe0] border-solid h-[82px] left-[-6px] rounded-[19px] shadow-[0px_5px_18px_0px_#214f460f] top-[204px] w-[342px]" data-node-id="691:3622" style={{ backgroundImage: "linear-gradient(173.34691490372663deg, rgba(255, 255, 255, 0.94) 4.5455%, rgba(255, 255, 255, 0.59) 95.455%)" }} data-name="Rectangle" />
            <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[28px] left-[14px] text-[#117539] text-[20px] top-[229px] tracking-[-1%] w-[32px]" data-node-id="691:3623">
              05
            </p>
            <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[24px] left-[54px] text-[#202d25] text-[17px] top-[222px] tracking-[-1%] w-[96px]" data-node-id="691:3624">
              HARVEST
            </p>
            <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[22px] left-[158px] text-[#202d25] text-[14px] top-[224px] tracking-[-1%] w-[138px]" data-node-id="691:3625">
              바로 먹기!
            </p>
            <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[18px] left-[54px] text-[#59665d] text-[12px] top-[252px] tracking-[-1%] w-[244px]" data-node-id="691:3626">
              수확이 실제 식탁 경험으로 연결
            </p>
          </div>
        </div>
      </div>
      <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[12px] items-start leading-[0] left-[24px] overflow-clip top-[3701px] tracking-[-1%] w-[342px]" data-node-id="691:3627" data-name="제목과 설명">
        <div className="font-['Noto_Sans_KR:Bold'] font-bold relative shrink-0 text-[#202d25] text-[28px] w-[342px]" data-node-id="691:3628">
          <p className="leading-[38px] mb-0">어떤 채소부터</p>
          <p className="leading-[38px]">키워볼까요?</p>
        </div>
        <div className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[#59665d] text-[14px] w-[342px]" data-node-id="691:3629">
          <p className="leading-[22px] mb-0">씨앗을 고르고, 빛과 물을 조절하며 재배 과정을</p>
          <p className="leading-[22px]">경험해 보세요.</p>
        </div>
      </div>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[16px] left-[18px] text-[12px] text-[color:var(--color-ui-green-cta,#228b38)] top-[3632px] tracking-[-1%] whitespace-nowrap" data-node-id="691:3630">
        전원버튼(LED점등)
      </p>
      <div className="absolute border border-[#ffffffe0] border-solid h-[69px] left-[24px] rounded-[23px] shadow-[0px_5px_18px_0px_#214f460f] top-[3531px] w-[342px]" data-node-id="691:3631" style={{ backgroundImage: "linear-gradient(174.39432913879722deg, rgba(255, 255, 255, 0.94) 4.5455%, rgba(255, 255, 255, 0.59) 95.455%)" }} />
      <div className="absolute left-[47px] size-[36px] top-[3548px]" data-node-id="691:3632" data-name="ICON / POWER">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconPower} />
      </div>
      <div className="absolute left-[calc(25%+14.5px)] size-[36px] top-[3548px]" data-node-id="691:3635" data-name="ICON / MODE">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconMode} />
      </div>
      <div className="absolute left-[calc(25%+80.5px)] size-[36px] top-[3548px]" data-node-id="691:3638" data-name="ICON / LIGHT">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconLight} />
      </div>
      <div className="absolute left-[calc(50%+47px)] size-[36px] top-[3547px]" data-node-id="691:3641" data-name="ICON / LOCK">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconLock} />
      </div>
      <div className="absolute left-[calc(75%+16.5px)] size-[36px] top-[3549px]" data-node-id="691:3646" data-name="ICON / TIMER">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconTimer} />
      </div>
      <div className="absolute h-[37px] left-[calc(25%+64.5px)] top-[3546px] w-0" data-node-id="691:3650">
        <div className="absolute inset-[-1.35%_-0.5px]">
          <img alt="" className="block max-w-none size-full" src={imgVector7} />
        </div>
      </div>
      <div className="absolute h-[37px] left-[calc(50%+32px)] top-[3546px] w-0" data-node-id="691:3651">
        <div className="absolute inset-[-1.35%_-0.5px]">
          <img alt="" className="block max-w-none size-full" src={imgVector7} />
        </div>
      </div>
      <div className="absolute h-[37px] left-[calc(75%-0.5px)] top-[3548px] w-0" data-node-id="691:3652">
        <div className="absolute inset-[-1.35%_-0.5px]">
          <img alt="" className="block max-w-none size-full" src={imgVector7} />
        </div>
      </div>
      <div className="absolute h-[37px] left-[calc(25%-0.5px)] top-[3546px] w-0" data-node-id="691:3653">
        <div className="absolute inset-[-1.35%_-0.5px]">
          <img alt="" className="block max-w-none size-full" src={imgVector7} />
        </div>
      </div>
      <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[28px] left-[calc(25%+1.5px)] text-[#202d25] text-[20px] top-[3475px] tracking-[-1%] whitespace-nowrap" data-node-id="691:3654">
        웰스팜의 쉬운 조작방법
      </p>
      <div className="absolute bg-white h-[790px] left-0 top-[4400px] w-[390px]" data-node-id="691:3655" data-name="Mobile Footer · 고객센터 / 기업정보">
        <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[normal] left-[24px] text-[#171717] text-[20px] top-[28px] whitespace-nowrap" data-node-id="691:3656">
          공지사항
        </p>
        <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[normal] left-[24px] text-[#59665d] text-[13px] top-[68px] whitespace-nowrap" data-node-id="691:3657">
          e-웰스레터 10월호
        </p>
        <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[normal] left-[24px] text-[#59665d] text-[13px] top-[96px] whitespace-nowrap" data-node-id="691:3658">
          e-카탈로그 10월호
        </p>
        <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[normal] left-[24px] text-[#59665d] text-[12px] top-[124px] w-[342px]" data-node-id="691:3659">
          [공지] 매트리스 케어 서비스 제공 품목 변경 안내
        </p>
        <div className="absolute bg-[#e7e8e7] h-px left-[24px] top-[165px] w-[342px]" data-node-id="691:3660" data-name="Rectangle" />
        <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[normal] left-[24px] text-[#171717] text-[20px] top-[190px] whitespace-nowrap" data-node-id="691:3661">
          고객센터
        </p>
        <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[normal] left-[24px] text-[#14452b] text-[27px] top-[228px] whitespace-nowrap" data-node-id="691:3662">
          1588-4113
        </p>
        <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[normal] left-[24px] text-[#59665d] text-[12px] top-[271px] whitespace-nowrap" data-node-id="691:3663">
          평일 09:00~18:00
        </p>
        <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[normal] left-[24px] text-[#59665d] text-[12px] top-[291px] whitespace-nowrap" data-node-id="691:3664">
          토요일 09:00~13:00
        </p>
        <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[normal] left-[24px] text-[#59665d] text-[11px] top-[311px] whitespace-nowrap" data-node-id="691:3665">
          토요일은 긴급상담만 가능합니다.
        </p>
        <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[normal] left-[24px] text-[#59665d] text-[10px] top-[336px] w-[342px]" data-node-id="691:3666">
          ※ 고객센터(콜센터) 이용 시 통신요금이 부과됩니다.
        </p>
        <div className="absolute left-[38px] size-[72px] top-[364px]" data-node-id="691:3667" data-name="Ellipse">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse5} />
        </div>
        <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[normal] left-[51.5px] text-[#555] text-[12px] top-[446px] whitespace-nowrap" data-node-id="691:3668">
          구매문의
        </p>
        <div className="absolute left-[159px] size-[72px] top-[364px]" data-node-id="691:3669" data-name="Ellipse">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse5} />
        </div>
        <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[normal] left-[175px] text-[#555] text-[12px] top-[446px] whitespace-nowrap" data-node-id="691:3670">
          1:1문의
        </p>
        <div className="absolute left-[280px] size-[72px] top-[364px]" data-node-id="691:3671" data-name="Ellipse">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse5} />
        </div>
        <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[normal] left-[297.5px] text-[#555] text-[12px] top-[446px] whitespace-nowrap" data-node-id="691:3672">
          AS접수
        </p>
        <div className="absolute bg-[#061d13] h-[300px] left-0 overflow-clip top-[490px] w-[390px]" data-node-id="691:3673" data-name="기업정보">
          <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Bold'] font-bold leading-[normal] left-[24px] text-[19px] text-white top-[24px] whitespace-pre" data-node-id="691:3674">{`KYOWON  교원`}</p>
          <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[normal] left-[24px] text-[12px] text-white top-[66px] whitespace-pre" data-node-id="691:3675">{`이용약관   개인정보처리방침`}</p>
          <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[normal] left-[24px] text-[12px] text-white top-[90px] whitespace-pre" data-node-id="691:3676">{`이메일주소무단수집거부   판매인조회`}</p>
          <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[normal] left-[24px] text-[12px] text-white top-[114px] whitespace-nowrap" data-node-id="691:3677">
            고객본인인증(Safe-key발급)
          </p>
          <div className="absolute bg-[#444] h-px left-[24px] top-[149px] w-[342px]" data-node-id="691:3678" data-name="Rectangle" />
          <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[normal] left-[24px] text-[#a8a8a8] text-[10px] top-[168px] w-[342px] whitespace-pre-wrap" data-node-id="691:3679">{`대표자 장평순  |  서울특별시 중구 을지로51(을지로2가6번지)`}</p>
          <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[normal] left-[24px] text-[#a8a8a8] text-[10px] top-[189px] w-[342px] whitespace-pre-wrap" data-node-id="691:3680">{`사업자등록번호 101-81-39767  |  통신판매업 신고 제 2016-서울중구-0988호`}</p>
          <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[normal] left-[24px] text-[#a8a8a8] text-[10px] top-[210px] w-[342px]" data-node-id="691:3681">
            개인정보보호책임자 Wells사업기획부문 허남석 부문장
          </p>
          <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[normal] left-[24px] text-[12px] text-white top-[242px] w-[342px]" data-node-id="691:3682">
            고객센터 1588-4113 / FAX 02-3408-5250
          </p>
          <p className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[normal] left-[24px] text-[#a8a8a8] text-[9px] top-[266px] whitespace-nowrap" data-node-id="691:3683">
            COPYRIGHT(C) KYOWON PROPERTY. ALL RIGHTS RESERVED.
          </p>
          <div className="absolute left-[216px] size-[40px] top-[4px]" data-node-id="691:3684" data-name="sub-40-sns-03 1" />
          <div className="absolute left-[285px] overflow-clip size-[40px] top-[-17px]" data-node-id="691:3685" data-name="sub-40-sns-01 1">
            <div className="absolute contents inset-[12.19%_30.13%_14.05%_34.15%]" data-node-id="691:3686" data-name="Group">
              <div className="absolute contents inset-[12.19%_30.13%_14.05%_34.15%]" data-node-id="691:3687" data-name="Mask group" />
            </div>
          </div>
          <div className="absolute contents left-[255px] top-[111px]" data-node-id="691:3690">
            <div className="absolute content-stretch flex gap-[10px] h-[30px] items-center left-[255px] top-[111px] w-[110px]" data-node-id="691:3691">
              <div className="relative shrink-0 size-[30px]" data-node-id="691:3692" data-name="Group">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup6} />
              </div>
              <div className="overflow-clip relative shrink-0 size-[30px]" data-node-id="691:3698" data-name="sub-40-sns-02 1">
                <div className="absolute contents inset-0" data-node-id="691:3699" data-name="Group">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup7} />
                  <div className="absolute contents inset-[21.1%_20.67%_22.06%_22.5%]" data-node-id="691:3701" data-name="Group">
                    <div className="absolute contents inset-[21.1%_20.67%_22.06%_22.5%]" data-node-id="691:3702" data-name="Group">
                      <div className="absolute inset-[21.1%_20.67%_22.06%_22.5%]" data-node-id="691:3703" data-name="Mask group">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMaskGroup} />
                      </div>
                    </div>
                    <div className="absolute inset-[31.59%_29.7%_35.1%_36.98%]" data-node-id="691:3707" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative shrink-0 size-[30px]" data-node-id="691:3708">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup18} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute left-[296px] size-[44px] top-[378px]" data-node-id="691:3711" data-name="스크린샷 2026-10-10 오후 4.17.23 1">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-[118.46%] left-0 max-w-none top-[-0.14%] w-full" src={img20261010417231} />
          </div>
        </div>
        <div className="absolute h-[44px] left-[169px] top-[382px] w-[57px]" data-node-id="691:3712" data-name="스크린샷 2026-10-10 오후 4.17.33 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img20261010417331} />
        </div>
        <div className="absolute h-[44px] left-[51px] top-[378px] w-[45px]" data-node-id="691:3713" data-name="스크린샷 2026-10-10 오후 4.17.40 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img20261010417401} />
        </div>
      </div>
      <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[16px] h-[259px] items-center justify-center leading-[0] left-0 overflow-clip pb-[40px] pt-[48px] px-[24px] text-center top-[4141px] w-[390px]" data-node-id="691:3714" data-name="Closing / 키우는 즐거움이 식탁 위의 신선함으로">
        <div className="font-['Noto_Sans_KR:Bold'] font-bold relative shrink-0 text-[#202d25] text-[32px] tracking-[3%] w-[342px]" data-node-id="691:3715">
          <p className="leading-[38px] mb-0">키우는 즐거움이</p>
          <p className="leading-[38px]">식탁 위의 신선함으로.</p>
        </div>
        <div className="font-['Noto_Sans_KR:Regular'] font-normal relative shrink-0 text-[14px] text-[color:var(--color-ui-deep-ink,#28352b)] tracking-[-1%] w-[342px]" data-node-id="691:3716">
          <p className="leading-[22px] mb-0">작은 채소를 돌보고 수확하는 일상,</p>
          <p className="leading-[22px]">웰스 미니팜과 함께 시작해 보세요.</p>
        </div>
      </div>
      <div className="absolute bg-[var(--color-ui-green-cta,#228b38)] content-stretch drop-shadow-[0px_7px_9px_#214f4629] flex h-[56px] items-center justify-center left-[24px] pl-[121px] pr-[120px] py-[17px] rounded-[28px] top-[4045px] w-[342px]" data-node-id="691:3717">
        <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[22px] relative shrink-0 text-[16px] text-white tracking-[-1%] whitespace-nowrap" data-node-id="691:3718">
          이 채소 키워보기
        </p>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[24px] items-start left-[24px] top-[944px] w-[342px]" data-node-id="691:3719">
        <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-node-id="691:3720" data-name="소개">
          <div className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[0] relative shrink-0 text-[#202d25] text-[32px] text-center tracking-[3%] w-[342px]" data-node-id="691:3721">
            <p className="leading-[38px] mb-0">집 안에 들이는</p>
            <p className="leading-[38px]">작은 유리 정원</p>
          </div>
        </div>
        <div className="border border-[#ffffffe0] border-solid content-stretch flex flex-col h-[456px] items-start overflow-clip px-[16px] py-[30px] relative rounded-[28px] shadow-[0px_5px_18px_0px_#214f460f] shrink-0 w-full" data-node-id="691:3722" style={{ backgroundImage: "linear-gradient(147.0305953942048deg, rgba(255, 255, 255, 0.94) 4.5455%, rgba(255, 255, 255, 0.59) 95.455%)" }} data-name="Glass card">
          <div className="content-stretch flex flex-col gap-[14px] items-start relative shrink-0 w-full" data-node-id="691:3723">
            <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-[310px]" data-node-id="691:3724" data-name="타입 선택">
              <button className="bg-[var(--color-ui-deep-forest,#14452b)] content-stretch flex flex-col items-start overflow-clip py-[10px] relative rounded-[24px] shrink-0 w-[151px]" data-node-id="691:3725" data-name="Wide · 12구" type="button" data-native-action="true" aria-pressed={selectedProduct==="Wide"} onClick={()=>select("Wide")}> 
                <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[22px] relative shrink-0 text-[15px] text-center text-white tracking-[-1%] w-[151px]" data-node-id="691:3726">
                  Wide · 12구
                </p>
              </button>
              <button className="bg-[#ffffff99] border border-[#14452b3d] border-solid content-stretch flex flex-col items-start overflow-clip py-[10px] relative rounded-[24px] shrink-0 w-[151px]" data-node-id="691:3727" data-name="Slim · 6구" type="button" data-native-action="true" aria-pressed={selectedProduct==="Slim"} onClick={()=>select("Slim")}> 
                <p className="[word-break:break-word] font-['Noto_Sans_KR:Medium'] font-medium leading-[22px] relative shrink-0 text-[15px] text-[color:var(--color-ui-deep-forest,#14452b)] text-center tracking-[-1%] w-[151px]" data-node-id="691:3728">
                  Slim · 6구
                </p>
              </button>
            </div>
            <div className="aspect-[308/242] relative shrink-0 w-full" data-node-id="691:3729" data-name="00188341070 1">
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <img alt="" className="absolute h-[127.27%] left-0 max-w-none top-[-19.01%] w-[99.68%]" src={isSlim ? assetPathPrefix+"/b452b019b90bd684.png" : img001883410701} style={isSlim?{height:"127.27%",width:"100%",top:"-19.01%",objectFit:"contain"}:undefined} />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[28px] relative shrink-0 text-[20px] text-[color:var(--color-ui-deep-forest,#14452b)] text-left tracking-[-1%] w-[310px]" data-node-id="691:3730">
              {isSlim?"작은 공간에도, Slim":"채소를 넉넉하게, Wide"}
            </p>
            <div className="[word-break:break-word] font-['Noto_Sans_KR:Regular'] font-normal leading-[0] relative shrink-0 text-[#59665d] text-[16px] text-left tracking-[-1%] w-[310px]" data-node-id="691:3731">
              <p className="leading-[26px] mb-0">{isSlim?"공간 활용이 중요할 땐 6구 슬림형.":"채소 소비가 많을 땐 12구 와이드형."}</p>
              <p className="leading-[26px]">{isSlim?"작은 공간에서도 신선한 채소를 키워보세요.":"우리 집 공간과 식습관에 맞춰 골라보세요."}</p>
            </div>
            <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[1.55] left-[199px] not-italic text-[22px] text-[color:var(--color-ui-dark-forest,#1b2a21)] text-left top-[314px] w-[26px]" data-node-id="691:3732">
              ↗
            </p>
          </div>
        </div>
      </div>
      <div className="absolute h-[297px] left-0 top-[1680px] w-[391px]" data-node-id="691:3733" data-name="Wells Farm · Blender 분해도">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[104%] left-[-3.66%] max-w-none top-[-2%] w-[103.73%]" src={imgWellsFarmBlender} />
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col items-start left-[23px] overflow-clip top-[1575px] w-[342px]" data-node-id="691:3734" data-name="제목과 설명">
        <div className="[word-break:break-word] font-['Noto_Sans_KR:Bold'] font-bold leading-[0] relative shrink-0 text-[#202d25] text-[28px] tracking-[-1%] w-[342px]" data-node-id="691:3735">
          <p className="leading-[38px] mb-0">겉보다 더 궁금한,</p>
          <p className="leading-[38px]">안쪽의 이야기.</p>
        </div>
      </div>
      <div className="absolute content-stretch flex items-center left-[3px] top-[3859px]" data-node-id="691:3736">
        <div className="h-[186px] relative rounded-[19px] shrink-0 w-[110px]" data-node-id="691:3737" data-name="상추 선택">
          <div className="absolute contents left-0 top-[-14px]" data-node-id="691:3738">
            <div className="absolute left-[11px] size-[88px] top-[22px]" data-node-id="691:3739" data-name="채소 원형 배경">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
            </div>
            <div className="absolute h-[124px] left-[11px] overflow-clip rounded-bl-[44px] rounded-br-[44px] top-[-14px] w-[88px]" data-node-id="691:3740" data-name="채소 · 하단 원형 클리핑">
              <div className="absolute h-[113px] left-[-12px] top-[29px] w-[111px]" data-node-id="691:3741" data-name="상추 이미지">
                <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={img1} />
              </div>
            </div>
            <div className="[word-break:break-word] absolute h-[49px] left-0 overflow-clip text-center top-[118px] w-[110px]" data-node-id="691:3742" data-name="채소명">
              <p className="-translate-x-1/2 absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[28px] left-[55px] text-[#202d25] text-[14px] top-0 tracking-[-1%] w-[110px]" data-node-id="691:3743">
                상추
              </p>
              <p className="-translate-x-1/2 absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[14px] left-[55px] text-[#59665d] text-[10px] top-[24px] tracking-[-1%] w-[110px]" data-node-id="691:3744">
                LETTUCE
              </p>
              <p className="-translate-x-1/2 absolute font-['Inter:Regular'] font-normal leading-[normal] left-[90px] not-italic size-[24px] text-[15px] text-white top-[-10px]" data-node-id="691:3745">
                ✓
              </p>
            </div>
          </div>
        </div>
        <div className="h-[186px] relative rounded-[19px] shrink-0 w-[110px]" data-node-id="691:3746" data-name="루콜라 선택">
          <div className="absolute left-[11px] size-[88px] top-[22px]" data-node-id="691:3747" data-name="채소 원형 배경">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={img2} />
          </div>
          <div className="absolute h-[124px] left-0 overflow-clip rounded-bl-[44px] rounded-br-[44px] top-[-14px] w-[99px]" data-node-id="691:3748" data-name="채소 · 하단 원형 클리핑">
            <div className="absolute flex items-center justify-center left-0 size-[132.06px] top-[20px]" data-node-id="691:3749">
              <div className="flex-none rotate-[3.34deg]">
                <div className="relative size-[125px]" data-name="루콜라 이미지">
                  <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={img3} />
                </div>
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] absolute h-[49px] left-0 overflow-clip text-center top-[118px] tracking-[-1%] w-[110px]" data-node-id="691:3750" data-name="채소명">
            <p className="-translate-x-1/2 absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[28px] left-[55px] text-[#202d25] text-[14px] top-0 w-[110px]" data-node-id="691:3751">
              루꼴라
            </p>
            <p className="-translate-x-1/2 absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[14px] left-[55px] text-[#59665d] text-[10px] top-[24px] w-[110px]" data-node-id="691:3752">
              ARUGULA
            </p>
          </div>
        </div>
        <div className="h-[186px] relative rounded-[19px] shrink-0 w-[110px]" data-node-id="691:3753" data-name="청경채 선택">
          <div className="absolute contents left-0 top-[-14px]" data-node-id="691:3754">
            <div className="absolute left-[11px] size-[88px] top-[22px]" data-node-id="691:3755" data-name="채소 원형 배경">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={img4} />
            </div>
            <div className="[word-break:break-word] absolute h-[49px] left-0 overflow-clip text-center top-[118px] tracking-[-1%] w-[110px]" data-node-id="691:3756" data-name="채소명">
              <p className="-translate-x-1/2 absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[28px] left-[55px] text-[#202d25] text-[14px] top-0 w-[110px]" data-node-id="691:3757">
                청경채
              </p>
              <p className="-translate-x-1/2 absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[14px] left-[55px] text-[#59665d] text-[10px] top-[24px] w-[110px]" data-node-id="691:3758">
                Bok Choy
              </p>
            </div>
            <div className="absolute h-[124px] left-[11px] overflow-clip rounded-bl-[44px] rounded-br-[44px] top-[-14px] w-[109px]" data-node-id="691:3759" data-name="채소 · 하단 원형 클리핑">
              <div className="absolute flex items-center justify-center left-[-62.17px] size-[200.342px] top-[-25.17px]" data-node-id="691:3760">
                <div className="-rotate-59 flex-none">
                  <div className="relative size-[146px]" data-name="청경채 이미지">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img alt="" className="absolute h-[128.5%] left-[63%] max-w-none top-[-95.36%] w-[166.98%]" src={img5} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="h-[186px] relative rounded-[19px] shrink-0 w-[110px]" data-node-id="691:3761" data-name="루콜라 선택">
          <div className="absolute left-[11px] size-[88px] top-[22px]" data-node-id="691:3762" data-name="채소 원형 배경">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={img6} />
          </div>
          <div className="absolute h-[124px] left-[11px] overflow-clip rounded-bl-[44px] rounded-br-[44px] top-[-14px] w-[88px]" data-node-id="691:3763" data-name="채소 · 하단 원형 클리핑">
            <div className="absolute flex items-center justify-center left-[-71px] size-[210.533px] top-[-22px]" data-node-id="691:3764">
              <div className="-scale-y-100 flex-none rotate-[132.6deg]">
                <div className="relative size-[149px]" data-name="Sorrel-red_veined-removebg 1">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgSorrelRedVeinedRemovebg1} />
                </div>
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] absolute h-[49px] left-0 overflow-clip text-center top-[118px] tracking-[-1%] w-[110px]" data-node-id="691:3765" data-name="채소명">
            <p className="-translate-x-1/2 absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[28px] left-[55px] text-[#202d25] text-[14px] top-0 w-[110px]" data-node-id="691:3766">
              적소렐
            </p>
            <p className="-translate-x-1/2 absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[14px] left-[55px] text-[#59665d] text-[10px] top-[24px] w-[110px]" data-node-id="691:3767">
              Red sorrel
            </p>
          </div>
        </div>
        <div className="h-[186px] relative rounded-[19px] shrink-0 w-[110px]" data-node-id="691:3768" data-name="청경채 선택">
          <div className="absolute contents left-0 top-[-14px]" data-node-id="691:3769">
            <div className="absolute left-[11px] size-[88px] top-[22px]" data-node-id="691:3770" data-name="채소 원형 배경">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={img4} />
            </div>
            <div className="[word-break:break-word] absolute h-[49px] left-0 overflow-clip text-center top-[118px] tracking-[-1%] w-[110px]" data-node-id="691:3771" data-name="채소명">
              <p className="-translate-x-1/2 absolute font-['Noto_Sans_KR:Medium'] font-medium leading-[28px] left-[55px] text-[#202d25] text-[14px] top-0 w-[110px]" data-node-id="691:3772">
                케일
              </p>
              <p className="-translate-x-1/2 absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[14px] left-[55px] text-[#59665d] text-[10px] top-[24px] w-[110px]" data-node-id="691:3773">
                Kale
              </p>
            </div>
            <div className="absolute h-[124px] left-[11px] overflow-clip rounded-bl-[44px] rounded-br-[44px] top-[-14px] w-[109px]" data-node-id="691:3774" data-name="채소 · 하단 원형 클리핑">
              <div className="absolute flex h-[174.417px] items-center justify-center left-[-43px] top-0 w-[172px]" data-node-id="691:3775">
                <div className="flex-none rotate-[26.95deg]">
                  <div className="h-[131.571px] relative w-[126.055px]" data-name="청경채 이미지">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img7} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute h-[37px] left-[65px] top-[3586px] w-0" data-node-id="691:3776">
        <div className="absolute inset-[-2.7%_-1px]">
          <img alt="" className="block max-w-none size-full" src={imgVector18} />
        </div>
      </div>
      <div className="absolute left-[62px] size-[6px] top-[3620px]" data-node-id="691:3777">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse6} />
      </div>
      <div className="absolute left-[60px] size-[10px] top-[3618px]" data-node-id="691:3778">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse7} />
      </div>
      <div className="absolute backdrop-blur-[9px] content-stretch drop-shadow-[0px_8px_12px_#1c3b2e0f] flex h-[62px] items-center justify-between left-[16px] overflow-clip pl-[20px] pr-[12px] rounded-[31px] top-[19px] w-[358px]" data-node-id="691:3779" data-name="Header / 01 / SOFT CAPSULE">
        <div className="h-[35px] relative shrink-0 w-[90px]" data-node-id="691:3780" data-name="675de64d-e506-4298-a98c-8b292dde51c5 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img675De64DE5064298A98C8B292Dde51C51} />
        </div>
        <div className="wf-new-header-actions">
          <div className="wf-new-bell" aria-hidden="true"><Bell size={20} strokeWidth={1.5}/></div>
        <div className="backdrop-blur-[9px] bg-[#ffffff8c] border border-[#fffffff2] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[22px] shadow-[0px_8px_24px_0px_#1c3b2e0f] shrink-0 size-[44px]" data-node-id="691:3781" data-name="Menu / circle">
          <div className="content-stretch flex flex-col gap-[5px] items-start overflow-clip relative shrink-0" data-node-id="691:3782" data-name="Frame">
            <div className="bg-[var(--color\/leaf-900,#14452b)] h-[1.5px] relative rounded-[4px] shrink-0 w-[16px]" data-node-id="691:3783" data-name="Rectangle" />
            <div className="bg-[var(--color\/leaf-900,#14452b)] h-[1.5px] relative rounded-[20px] shrink-0 w-[11px]" data-node-id="691:3784" data-name="Rectangle" />
          </div>
        </div>
        </div>
      </div>
      <div className="absolute contents left-[27px] top-[327px]" data-node-id="691:3789">
        <div className="absolute left-[27px] size-[334px] top-[327px]" data-node-id="691:3790" data-name="00188341070 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img001883410701} />
        </div>
        <div className="[word-break:break-word] absolute backdrop-blur-[11px] bg-[#e8fff11a] content-stretch flex flex-col font-['Noto_Sans_KR:Regular'] font-normal gap-[3px] items-start left-[calc(25%+86.5px)] overflow-clip p-[16px] rounded-[12px] text-[#202d25] top-[361px] tracking-[-1%] w-[192px]" data-node-id="691:3791" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Glass / Water">
          <p className="leading-[14px] relative shrink-0 text-[11px] w-[104px]" data-node-id="691:3792">{`WATER & LIFE`}</p>
          <p className="leading-[22px] relative shrink-0 text-[14px] w-[175px]" data-node-id="691:3793">
            집 안에 들이는 작은 유리 정원
          </p>
        </div>
      </div>
      <div className="[word-break:break-word] absolute bg-[#ffffff0f] font-normal h-[50px] leading-[normal] left-[24px] overflow-clip rounded-[25px] text-white top-[686px] w-[342px] whitespace-nowrap" data-node-id="691:3794" data-name="제품 구조 보기 / 보조 CTA">
        <p className="absolute font-['Noto_Sans_KR:Regular'] left-[20px] text-[15px] top-[15px]" data-node-id="691:3795">
          제품 구조 보기
        </p>
        <p className="absolute font-['Inter:Regular'] left-[300px] not-italic text-[22px] top-[11px]" data-node-id="691:3796">
          ↗
        </p>
      </div>
      <div className="absolute contents left-[calc(25%+61.5px)] top-[850px]" data-node-id="691:3797">
        <div className="absolute h-[74px] left-[calc(75%+13.5px)] top-[883px] w-[68px]" data-node-id="691:3798" data-name="b3b7319f-2c9c-414b-904b-ac8e1c6adb84 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgB3B7319F2C9C414B904BAc8E1C6Adb841} />
        </div>
        <div className="absolute content-stretch flex gap-[10px] h-[50px] items-start left-[calc(25%+61.5px)] p-[10px] top-[850px] w-[151px]" data-node-id="691:3799">
          <div className="absolute h-[50px] left-0 top-0 w-[151px]" data-node-id="691:3800" data-name="Union">
            <div className="absolute inset-[-28%_-9.27%]">
              <img alt="" className="block max-w-none size-full" src={imgUnion} />
            </div>
          </div>
          <div className="[word-break:break-word] absolute font-['Noto_Sans_KR:Regular'] font-normal leading-[0] left-[7px] text-[10px] text-black top-[8px] tracking-[-2%] whitespace-nowrap" data-node-id="691:3803">
            <p className="leading-[14px] mb-0">안녕하세요 팜이에요!</p>
            <p className="leading-[14px]">궁금한 게 있으시면 말씀해 주세요!</p>
          </div>
        </div>
      </div>
      <div className="[word-break:break-word] absolute bg-[#ffffff2e] content-stretch flex flex-col gap-[3px] h-[65px] items-start left-[21px] overflow-clip p-[16px] rounded-[12px] top-[575px] tracking-[-1%] w-[118px]" data-node-id="691:3804" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Glass / Water">
        <p className="font-['Noto_Sans_KR:Regular'] font-normal leading-[14px] relative shrink-0 text-[#202d25] text-[11px] whitespace-nowrap" data-node-id="691:3805">
          GROWING LIGHT
        </p>
        <p className="font-['Noto_Sans_KR:Medium'] font-medium h-[25px] leading-[22px] relative shrink-0 text-[14px] text-[color:var(--color-foundation-white,white)] w-[62px]" data-node-id="691:3806">
          빛을 담다
        </p>
      </div>
    </div>
  );
}
