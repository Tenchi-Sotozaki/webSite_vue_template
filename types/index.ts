export interface AILayoutData {
  col_span: number;
  row_span: number;
  margin_top: string;
  margin_bottom: string;
  object_position: string;
}

export interface PortfolioImage {
  id: string;
  storage_url: string;
  title?: string;
  ai_layout_data: AILayoutData;
  created_at: string;
}
