import styled, { keyframes } from 'styled-components'
import { colors, topicThemes } from '../../styles/colors'

const cardAnimation = keyframes`
  from { height: 0; opacity: 0; }
  to { height: auto; opacity: 1; }
`

export const SItem = styled.div`
  padding: 5px;
  animation: ${cardAnimation} 500ms linear;
`

export const SCard = styled.div`
  width: 220px;
  height: 130px;
  background-color: ${colors.white};
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: stretch;
  padding: 15px 13px 19px;
`

export const SGroup = styled.div`
  width: 100%;
  height: 20px;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`

export const STheme = styled.div`
  width: auto;
  height: 20px;
  padding: 5px 14px;
  border-radius: 18px;
  background-color: ${({ $topic }) => topicThemes[$topic]?.bg || colors.orangeBg};
`

export const SThemeText = styled.p`
  font-size: 10px;
  font-weight: 600;
  line-height: 10px;
  color: ${({ $topic }) => topicThemes[$topic]?.text || colors.orangeText};
`

export const SBtn = styled.div`
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 2px;
`

export const SBtnDot = styled.div`
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background-color: ${colors.textMuted};
`

export const SContent = styled.div`
  height: 64px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
`

export const STitle = styled.h3`
  font-size: 14px;
  font-weight: 500;
  line-height: 18px;
  color: ${colors.black};
  margin-bottom: 10px;
`

export const SDate = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
`

export const SDateText = styled.p`
  margin-left: 6px;
  font-size: 10px;
  line-height: 13px;
  color: ${colors.textMuted};
  letter-spacing: 0.2px;
`