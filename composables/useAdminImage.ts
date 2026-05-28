import { ref } from 'vue';

export const useAdminImage = () => {
  // 【修正ポイント】 <any> を明示的に指定することで、
  // データベースの型が未定義（never）になってしまう問題を回避します。
  const supabase = useSupabaseClient<any>();
  const isUploading = ref(false);
  const uploadError = ref<string | null>(null);

  const uploadImage = async (file: File, workId: string) => {
    isUploading.value = true;
    uploadError.value = null;

    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${crypto.randomUUID()}.${fileExt}`;
      const filePath = `works/${workId}/${fileName}`;

      // 1. Storageへのアップロード
      const { error: storageError } = await supabase.storage
        .from('portfolio_images')
        .upload(filePath, file);

      if (storageError) throw storageError;

      // 2. 公開URLの取得
      const { data: publicUrlData } = supabase.storage
        .from('portfolio_images')
        .getPublicUrl(filePath);

      // 3. データベースへの保存
      const { error: dbError, data: dbData } = await supabase
        .from('images')
        .insert({
          work_id: workId,
          storage_url: publicUrlData.publicUrl,
          ai_layout_data: null 
        })
        .select()
        .single();

      if (dbError) throw dbError;

      // 4. AI解析APIの呼び出し（ステップ3の処理）
      try {
        await $fetch('/api/analyze-layout', {
          method: 'POST',
          body: {
            imageId: dbData.id,
            imageUrl: publicUrlData.publicUrl
          }
        });
      } catch (aiError) {
        console.error('AI解析エラー:', aiError);
      }

      return dbData;
    } catch (err: any) {
      uploadError.value = err.message || 'アップロード失敗';
      return null;
    } finally {
      isUploading.value = false;
    }
  };

  return { uploadImage, isUploading, uploadError };
};