import styled from 'styled-components'
import { colors } from '../../styles/colors'

export const SMain = styled.main`
  width: 100%;
  background-color: ${colors.bgMain};
`

export const SMainBlock = styled.div`
  width: 100%;
  margin: 0 auto;
  padding: 25px 0 49px;
`

export const SMainContent = styled.div`
  width: 100%;
  display: flex;
`

export const SLoading = styled.p`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 60vh;
  font-size: 20px;
  color: ${colors.textDark};
`