// Slugs for published translations. Do not infer localized URLs from article titles.
const articles = [
  ["/guides/ban-ve-cong-trinh","/en/guides/construction-drawings"],
  ["/guides/bao-cao-pdf-va-sao-luu","/en/guides/pdf-reports-and-backup"],
  ["/guides/bat-dau-nhanh","/en/guides/getting-started"],
  ["/guides/chia-se-va-phan-quyen","/en/guides/sharing-and-permissions"],
  ["/guides/chup-anh-dong-dau-chu-thich","/en/guides/photos-stamping-annotations"],
  ["/guides/ghi-chu-va-bao-mat","/en/guides/notes-and-private-vault"],
  ["/guides/nhan-cong-cham-cong","/en/guides/labor-attendance-payroll"],
  ["/guides/quan-ly-tai-chinh","/en/guides/project-finance"],
  ["/guides/quan-ly-vat-tu-kho","/en/guides/materials-inventory"],
  ["/guides/tao-team","/en/guides/create-a-team"],
  ["/blog/chuan-hoa-ho-so-anh-nghiem-thu-cong-trinh","/en/blog/standardize-construction-inspection-photo-records"],
  ["/blog/kiem-soat-vat-tu-va-dong-tien-cong-trinh-tranh-that-thoat","/en/blog/linking-jobsite-inventory-to-project-finance"],
  ["/blog/xem-ban-ve-cad-dxf-va-ghim-loi-ngoai-cong-truong","/en/blog/mobile-dxf-cad-drawings-and-field-issue-pins"],
];
const sections=["/","/features","/pricing","/support","/download","/privacy","/terms","/delete-account","/blog","/guides"];
export function localizedPaths(pathname:string) {
  const path=pathname.replace(/\/$/,"") || "/";
  const vi=path.replace(/^\/en(?=\/|$)/,"") || "/";
  const pair=articles.find(row=>row.includes(path));
  if(pair) return {vi:pair[0],en:pair[1],paired:true};
  if(sections.includes(vi)) return {vi,en:vi==="/"?"/en":"/en"+vi,paired:true};
  const section=vi.startsWith("/guides/")?"/guides":vi.startsWith("/blog/")?"/blog":"";
  return {vi:section||"/",en:"/en"+section,paired:false};
}
