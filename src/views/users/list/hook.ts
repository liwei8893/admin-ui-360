const GradeEnum = [0, 1, 2, 5, 7, 9, 11, 14, 13, 12, 51]
export function useMatch(form: Recordable, text: string) {
  // 匹配手机号
  const matchMobile = () => {
    return form.mobile = text.match(/\d{11}/)?.[0] ?? ''
  }

  // 匹配年级
  const matchGrade = (): string | undefined => {
    // 匹配1-9
    let grade = text.match(/[一二三四五六七八九1-9]年级/)?.[0]
    if (grade) {
      // 替换一到九为数字
      const replacedGrade = grade.replace(/[一二三四五六七八九]年级/g, (match) => {
        return match.replace('一', '1').replace('二', '2').replace('三', '3')
          .replace('四', '4').replace('五', '5').replace('六', '6')
          .replace('七', '7').replace('八', '8').replace('九', '9')
      }).charAt(0)
      return form.grade_id = GradeEnum[replacedGrade] ? String(GradeEnum[replacedGrade]) : void 0
    }

    // 如果1-9没有就匹配高中
    grade = text.match(/高[中一二三1-3]/)?.[0]
    if (grade) {
      const replacedGrade = grade.replace(/高[中一二三1-3]/g, (match) => {
        return match.replace('一', '1')
          .replace('二', '2')
          .replace('三', '3')
          .replace('中', '1')
          .replace('1', '10')
          .replace('2', '10')
          .replace('3', '10')
      }).substring(1, 3)
      return form.grade_id = GradeEnum[replacedGrade] ? String(GradeEnum[replacedGrade]) : void 0
    }
    return void 0
  }

  const matchUserName = (): string => {
    const userName = text.match(/姓名[：:]\s*(.*?)\n/)
    return form.user_name = userName?.[1] || (text.match(/\d{11}/)?.[0] ?? '')
  }
  return { matchMobile, matchGrade, matchUserName }
}
