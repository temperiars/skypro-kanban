import styled from 'styled-components'
import { Link } from 'react-router-dom'
import { colors } from '../styles/colors'

export const SWrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: ${colors.bgMain};
  color: ${colors.black};
`

export const STitle = styled.h1`
  font-size: 64px;
  font-weight: 700;
  margin-bottom: 10px;
`

export const SText = styled.p`
  font-size: 18px;
  margin-bottom: 20px;
`

export const SLink = styled(Link)`
  color: ${colors.primary};
  font-size: 14px;
  text-decoration: underline;
`