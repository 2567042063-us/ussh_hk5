import NguphapLayout from "../../NguphapLayout";
import { DATA_GTHNQ4 } from "../data-gthnq4";
import { GrammarPage } from "../GrammarPage";

export default function TongHop2Page() {
  return (
    <NguphapLayout>
      <GrammarPage
        titleZh="语法"
        title="Tổng hợp NP HK5 — GTHNq4"
        subtitle="GTHNq4 (第一–七课) · 1 ví dụ / điểm lấy từ dữ liệu gthnq4"
        routeSlug="tonghop-np-hk4-gthnq4"
        data={DATA_GTHNQ4}
        footerLabel="Tổng hợp ngữ pháp khẩu ngữ Hán ngữ 4 (nguồn gthnq4)"
        showSourceFilter
        // onOpenMenu={() => setSidebarCollapsed(false)}
      />
    </NguphapLayout>
  );
}
