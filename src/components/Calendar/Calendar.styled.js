import styled from 'styled-components'
import { colors } from '../../styles/colors'

export const SCalendar = styled.div`
  width: 182px;
  margin-bottom: 20px;
`

export const STitle = styled.p`
  margin-bottom: 14px;
  padding: 0 7px;
  color: ${colors.black};
  font-size: 14px;
  font-weight: 600;
  line-height: 1;
`

export const SBlock = styled.div`
  display: block;
`

export const SNav = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 14px;
  padding: 0 7px;
`

export const SMonth = styled.div`
  color: ${colors.textMuted};
  font-size: 14px;
  line-height: 25px;
  font-weight: 600;
`

export const SNavActions = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`

export const SNavAction = styled.div`
  width: 18px;
  height: 25px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    fill: ${colors.textMuted};
  }
`

export const SContent = styled.div`
  margin-bottom: 12px;
`

export const SDaysNames = styled.div`
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  justify-content: space-between;
  margin: 7px 0;
  padding: 0 7px;
`

export const SDayName = styled.div`
  color: ${colors.textMuted};
  font-size: 10px;
  font-weight: 500;
  line-height: normal;
  letter-spacing: -0.2px;
`

export const SCells = styled.div`
  width: 182px;
  height: 126px;
  display: flex;
  flex-wrap: wrap;
`

export const SCell = styled.div`
  width: 22px;
  height: 22px;
  margin: 2px;
  border-radius: 50%;
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  justify-content: center;
  color: ${colors.textMuted};
  font-size: 10px;
  line-height: 1;
  letter-spacing: -0.2px;
  cursor: pointer;

  &:hover {
    background-color: ${colors.bgPopup};
  }
`

export const SPeriod = styled.div`
  padding: 0 7px;
`

export const SPeriodText = styled.p`
  color: ${colors.textMuted};
  font-size: 10px;
  line-height: 1;

  span { color: ${colors.black}; }
`