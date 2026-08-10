export const formatDate = (isoStr: string): string => {
  if (!isoStr) return '';
  const d = new Date(isoStr);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);

  if (diffMins < 1) return 'vừa xong';
  if (diffMins < 60) return `${diffMins} phút trước`;
  if (diffHours < 24) return `${diffHours} giờ trước`;

  const pad = (num: number) => String(num).padStart(2, '0');
  const day = d.getDate();
  const month = d.getMonth() + 1;
  const hours = pad(d.getHours());
  const minutes = pad(d.getMinutes());

  if (d.getFullYear() === now.getFullYear()) {
    return `${day} tháng ${month} lúc ${hours}:${minutes}`;
  } else {
    return `${day} tháng ${month}, ${d.getFullYear()} lúc ${hours}:${minutes}`;
  }
};
