import styled from 'styled-components'
import { colors } from '../../styles/colors'

export const SColumn = styled.div`
  width: 20%;
  margin: 0 auto;
  display: block;
`

export const STitle = styled.div`
  padding: 0 10px;
  margin: 15px 0;
`

export const STitleText = styled.p`
  color: ${colors.textMuted};
  font-size: 14px;
  font-weight: 600;
  line-height: 1;
  text-transform: uppercase;
`

export const SCards = styled.div`
  width: 100%;
  display: block;
  position: relative;
`